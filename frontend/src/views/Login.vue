<template>
  <main class="page-shell centered-page">
    <section class="form-card">
      <div class="form-card">
    <h1>Login</h1>
<!-- sisselogimise vorm-->
    <form @submit.prevent="login">
      <div>
        <label for="email">Email:</label>
        <!-- eposti sisestamine-->
        <input
          id="email"
          type="email"
          v-model="email"
          required
        >
      </div>

      <div>
        <label for="password">Password:</label>
        <!-- parooli sisestamine -->
        <input
          id="password"
          type="password"
          v-model="password"
          required
        >
      </div>
      <!-- sisselogimise nupp-->
      <div class="login-buttons">
    <button type="submit">Login</button>
    <span>OR</span>
        <!--  suunab regristreerimislehele-->
    <button type="button" @click="$router.push('/signup')">
        Signup
    </button>
</div>
    </form>
<!-- kuvab veateate-->
    <p v-if="error">{{ error }}</p>

    </div>
    </section>
  </main>
</template>

<script>
export default {
  data() {
    //komponendi algsed väärtused
    return {
      email: '',
      password: '',
      error: ''
    }
  },

  methods: {
    //kasutaja sisselogimine
    async login() {
      this.error = '' //kustutab eelmise veateate

      try {
        //saadab sisselogimispäringu serverile
        const response = await fetch('http://localhost:3000/api/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          credentials: 'include', //lubab küpsiste kasutamise
          body: JSON.stringify({
            //kasutaja sisestatud andmed
            email: this.email,
            password: this.password
          })
        })
//loeb serveri vastuse
        const data = await response.json()
//kui sisselogimine ebaõnnestub, kuvab veateate
        if (!response.ok) {
          this.error = data.message || 'Login failed'
          return
        }
//eduka sisselogimise korral suunab avalehele
        this.$router.push('/')
      } catch (error) {
        //kuvab veateate serveriga ühenduse loomisel tekkiva vea korral
        this.error = 'Could not connect to the server'
      }
    }
  }
}
</script>
