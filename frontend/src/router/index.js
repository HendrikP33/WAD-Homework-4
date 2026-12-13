import { createRouter, createWebHashHistory } from 'vue-router'

import Home from '../views/Home.vue'
import Contacts from '../views/Contacts.vue'
import Signup from '../views/Signup.vue'
import Login from '../views/Login.vue'
import AddPost from '../views/AddPost.vue'
import Post from '../views/Post.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { requiresAuth: true }
  },
  {
    path: '/contacts',
    name: 'Contacts',
    component: Contacts
  },
  {
    path: '/signup',
    name: 'Signup',
    component: Signup
  },
  {
    path: '/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/add-post',
    name: 'AddPost',
    component: AddPost,
    meta: { requiresAuth: true }
  },
  {
    path: '/post/:id',
    name: 'Post',
    component: Post,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

router.beforeEach(async (to, from, next) => {
  if (to.matched.some(record => record.meta.requiresAuth)) {
    try {
      const response = await fetch('http://localhost:3000/api/auth', {
        method: 'GET',
        credentials: 'include'
      })

      if (response.ok) {
        next()
      } else {
        next('/login')
      }
    } catch (error) {
      console.error('Authentication check failed:', error)
      next('/login')
    }
  } else {
    next()
  }
})

export default router