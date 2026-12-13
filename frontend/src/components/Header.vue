<template>
  <!-- Lehe päis -->
  <header class="site-header">
    <!-- Navigation bar -->
    <nav class="main-nav">
      <!-- Lingid Home ja Contacts lehtedele -->
      <router-link to="/">Home</router-link>
      <router-link to="/contacts">Contacts</router-link>

    </nav>
  </header>
</template>

<script>
export default {
  data() {
    return {
      // näitab, kas kasutaja sisselogitud, algselt false ehk näitab, et ei ole
      isAuthenticated: false
    }
  },

  // jälgib muutusi
  watch: {
    // kui kasutaja marsruut muutub, ss käivitub
    $route() {
      // kontrollib, kas kasutaja on sisselogitud
      this.checkAuth()
    }
  },

  mounted() {
    this.checkAuth()
  },

  methods: {
    async checkAuth() {
      try {
        // saadab serverile autentimise kontrollimiseks GET päringu
        const response = await fetch('http://localhost:3000/api/auth', {
          // päringuga saadab kaasa ka küpsised (cookies noh, teate küll)
          credentials: 'include'
        })

        // kui server tagastab eduka vastuse, ss väärtus true, muidu false
        this.isAuthenticated = response.ok
      } catch (error) {
        // kui päringul tekib viga, siis loetakse kasutaja välja logituks
        this.isAuthenticated = false
      }
    },

    // väljalogimise funktsioon
    async logout() {
      try {
        // serverile päring
        const response = await fetch('http://localhost:3000/api/logout', {
          method: 'POST',
          credentials: 'include'
        })

        // kontrollib kas serveri vastus edukas
        if (response.ok) {
          // kasutaja autentimisolek falseiks ja suunab login lehele
          this.isAuthenticated = false
          this.$router.push('/login')
        }
      } catch (error) {
        // vea korral kuvab veateate brauseri konsoolis
        console.error('Logout failed:', error)
      }
    }
  }
}
</script>
