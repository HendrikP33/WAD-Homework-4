// server.js
const express = require('express');
const pool = require('./database');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');



const port = process.env.PORT || 3000;

const JWT_SECRET = process.env.JWT_SECRET;

const app = express();

app.use(cors({
    origin: 'http://localhost:8080',
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// Check whether the user is authenticated
function authenticateToken(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: 'Access denied. Please log in.'
        });
    }

    try {
        const verified = jwt.verify(token, JWT_SECRET);
        req.user = verified;
        next();
    } catch (err) {
        return res.status(403).json({
            message: 'Invalid or expired token'
        });
    }
}

// Create the database tables automatically
async function createTables() {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                email VARCHAR(255) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL
            )
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS posts (
                id SERIAL PRIMARY KEY,
                body TEXT NOT NULL,
                date DATE DEFAULT CURRENT_DATE
            )
        `);

        console.log('Database tables are ready');
    } catch (err) {
        console.error('Error creating database tables:', err.message);
        throw err;
    }
}

// Test route
app.get('/api', (req, res) => {
    res.json({ message: 'PostIt backend is running' });
});

// SIGNUP
app.post('/api/signup', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        const existingUser = await pool.query(
            'SELECT * FROM users WHERE email = $1',
            [email]
        );

        if (existingUser.rows.length > 0) {
            return res.status(409).json({
                message: 'User already exists'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await pool.query(
            'INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email',
            [email, hashedPassword]
        );

        const token = jwt.sign(
            { id: newUser.rows[0].id, email: newUser.rows[0].email },
            JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.cookie('token', token, {
            httpOnly: true,
            sameSite: 'lax'
        });

        res.status(201).json({
            message: 'User registered successfully',
            user: newUser.rows[0]
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error' });
    }
});

// LOGIN
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required'
            });
        }

        const user = await pool.query(
            'SELECT * FROM users WHERE email = $1',
            [email]
        );

        if (user.rows.length === 0) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const validPassword = await bcrypt.compare(
            password,
            user.rows[0].password
        );

        if (!validPassword) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

        const token = jwt.sign(
            { id: user.rows[0].id, email: user.rows[0].email },
            JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.cookie('token', token, {
            httpOnly: true,
            sameSite: 'lax'
        });

        res.json({
            message: 'Login successful',
            user: {
                id: user.rows[0].id,
                email: user.rows[0].email
            }
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error' });
    }
});

// LOGOUT
app.post('/api/logout', (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        sameSite: 'lax'
    });

    res.json({ message: 'Logged out successfully' });
});

// CHECK AUTHENTICATION
app.get('/api/auth', authenticateToken, (req, res) => {
    res.json({
        authenticated: true,
        user: req.user
    });
});

// GET all posts
app.get('/api/posts', authenticateToken, async (req, res) => {
    try {
        const posts = await pool.query(
            'SELECT * FROM posts ORDER BY date DESC, id DESC'
        );

        res.json(posts.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error' });
    }
});

// GET one post by ID
app.get('/api/posts/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;

        const post = await pool.query(
            'SELECT * FROM posts WHERE id = $1',
            [id]
        );

        if (post.rows.length === 0) {
            return res.status(404).json({ message: 'Post not found' });
        }

        res.json(post.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error' });
    }
});

// CREATE a post
app.post('/api/posts', authenticateToken, async (req, res) => {
    try {
        const { body } = req.body;

        if (!body || !body.trim()) {
            return res.status(400).json({
                message: 'Post body is required'
            });
        }

        const newPost = await pool.query(
            'INSERT INTO posts (body) VALUES ($1) RETURNING *',
            [body.trim()]
        );

        res.status(201).json(newPost.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error' });
    }
});

// UPDATE a post
app.put('/api/posts/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;
        const { body } = req.body;

        if (!body || !body.trim()) {
            return res.status(400).json({
                message: 'Post body is required'
            });
        }

        const updatedPost = await pool.query(
            'UPDATE posts SET body = $1 WHERE id = $2 RETURNING *',
            [body.trim(), id]
        );

        if (updatedPost.rows.length === 0) {
            return res.status(404).json({ message: 'Post not found' });
        }

        res.json(updatedPost.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error' });
    }
});

// DELETE one post
app.delete('/api/posts/:id', authenticateToken, async (req, res) => {
    try {
        const { id } = req.params;

        const deletedPost = await pool.query(
            'DELETE FROM posts WHERE id = $1 RETURNING *',
            [id]
        );

        if (deletedPost.rows.length === 0) {
            return res.status(404).json({ message: 'Post not found' });
        }

        res.json({
            message: 'Post deleted successfully',
            post: deletedPost.rows[0]
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error' });
    }
});

// DELETE all posts
app.delete('/api/posts', authenticateToken, async (req, res) => {
    try {
        await pool.query('DELETE FROM posts');

        res.json({ message: 'All posts deleted successfully' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ message: 'Server error' });
    }
});

// Start the server after creating the tables
createTables()
    .then(() => {
        app.listen(port, () => {
            console.log('Server is listening to port ' + port);
        });
    })
    .catch(() => {
        console.error('Server could not start');
        process.exit(1);
    });