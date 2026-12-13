// database.js
const Pool = require('pg').Pool;

const pool = new Pool({
    user: process.env.PGUSER || 'postgres',
    password: process.env.PGPASSWORD,
    database: 'postit',
    host: 'localhost',
    port: 5432
});

module.exports = pool;