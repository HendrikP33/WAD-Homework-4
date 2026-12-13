<template>
  <header class="site-header">
    <nav class="main-nav">
      <router-link to="/">Home</router-link>
      <router-link to="/contacts">Contacts</router-link>

    </nav>
  </header>
</template>

<script>
export default {
  data() {
    return {
      isAuthenticated: false
    }
  },

  watch: {
    $route() {
      this.checkAuth()
    }
  },

  mounted() {
    this.checkAuth()
  },

  methods: {
    async checkAuth() {
      try {
        const response = await fetch('http://localhost:3000/api/auth', {
          credentials: 'include'
        })

        this.isAuthenticated = response.ok
      } catch (error) {
        this.isAuthenticated = false
      }
    },

    async logout() {
      try {
        const response = await fetch('http://localhost:3000/api/logout', {
          method: 'POST',
          credentials: 'include'
        })

        if (response.ok) {
          this.isAuthenticated = false
          this.$router.push('/login')
        }
      } catch (error) {
        console.error('Logout failed:', error)
      }
    }
  }
}
</script>