<template>
  <main class="page-shell centered-page">
    <section class="form-card">
      <div class="form-card">
    <h1>Login</h1>

    <form @submit.prevent="login">
      <div>
        <label for="email">Email:</label>
        <input
          id="email"
          type="email"
          v-model="email"
          required
        >
      </div>

      <div>
        <label for="password">Password:</label>
        <input
          id="password"
          type="password"
          v-model="password"
          required
        >
      </div>
      <div class="login-buttons">
    <button type="submit">Login</button>
    <span>OR</span>
    <button type="button" @click="$router.push('/signup')">
        Signup
    </button>
</div>
    </form>

    <p v-if="error">{{ error }}</p>

    </div>
    </section>
  </main>
</template>

<script>
export default {
  data() {
    return {
      email: '',
      password: '',
      error: ''
    }
  },

  methods: {
    async login() {
      this.error = ''

      try {
        const response = await fetch('http://localhost:3000/api/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          credentials: 'include',
          body: JSON.stringify({
            email: this.email,
            password: this.password
          })
        })

        const data = await response.json()

        if (!response.ok) {
          this.error = data.message || 'Login failed'
          return
        }

        this.$router.push('/')
      } catch (error) {
        this.error = 'Could not connect to the server'
      }
    }
  }
}
</script>