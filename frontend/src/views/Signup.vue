
<template>
  <main class="page-shell centered-page">
    <section class="page-panel">
      <div class="form-card">
        <h1>Sign up</h1>

        <form @submit.prevent="signup">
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

          <button type="submit">Signup</button>
        </form>

        <p v-if="error" class="error-message">{{ error }}</p>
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
    async signup() {
      this.error = ''

      try {
        const response = await fetch('http://localhost:3000/api/signup', {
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
          this.error = data.message || 'Signup failed'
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
