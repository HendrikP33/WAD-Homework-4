
<template>
  <main class="page-shell centered-page">
    <section class="page-panel">
      <div class="form-card">
        <h1>Sign up</h1>

        <!-- regristreerimisvorm, kus lehte ei laadita uuesti. -->
        <form @submit.prevent="signup">
          <div>
            <label for="email">Email:</label>
            <!-- eposti sisestamine -->
            <input
              id="email"
              type="email"
              v-model="email"
              required
            >
          </div>

          <div>
            <label for="password">Password:</label>
            <!-- parooli sisestamine-->
            <input
              id="password"
              type="password"
              v-model="password"
              required
            >
          </div>
        <!-- regristreerimisnupp -->
          <button type="submit">Signup</button>
        </form>
        <!--kuvab veateate kui tekib viga -->
        <p v-if="error" class="error-message">{{ error }}</p>
      </div>
    </section>
  </main>
</template>

<script>
export default {
  data() {
 //   <!-- komponendi algsed väärtused -->
    return {
      email: '',
      password: '',
      error: ''
    }
  },

  methods: {
    //kasutaja regristreerimine
    async signup() {
      this.error = '' //kustutuab eelmise veateate

      try {
        //saadab regristreerimispäringu serverile
        const response = await fetch('http://localhost:3000/api/signup', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          credentials: 'include', //lubab küpsiste kasitamise
          body: JSON.stringify({
            //kasuitaja sisestatud andmed
            email: this.email,
            password: this.password
          })
        })
    //loeb serveri vastuse
        const data = await response.json()

        if (!response.ok) {
          //kui regristeerimine ebaõnnestub, kuvab veateate
          this.error = data.message || 'Signup failed'
          return
        }
// eduka regristreerimise korral suunab avalehele
        this.$router.push('/')
      } catch (error) {
        //kuvab veateate serveriga ühenduse loomisel tekkiva vea korral
        this.error = 'Could not connect to the server'
      }
    }
  }
}
</script>
