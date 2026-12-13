
<template>
  <main class="page-shell">
    <section class="feed-layout">
      <aside class="side-panel"></aside>

      <!-- postituste kuvamine-->
      <section class="posts">
        <!-- väljalogimise nupp-->
        <button class="primary-button logout-button" @click="logout">
          Logout
        </button>

        <!-- kuvab veateate või teksti, kui postitusi pole-->
        <p v-if="error">{{ error }}</p>
        <p v-else-if="posts.length === 0">
          There are no posts yet.
        </p>

        <!-- kuvab kõik postitused -->
        <router-link
          v-for="post in posts"
          :key="post.id"
          :to="'/post/' + post.id"
          class="post"
        >
          <!-- postituse kuupöev ja tekst-->
          <time>{{ formatDate(post.date) }}</time>
          <p>{{ post.body }}</p>
        </router-link>

        <div class="home-actions">
          <!-- suunab postituse lisamise lehele-->
          <router-link to="/add-post" class="primary-button">
            Add post
          </router-link>

          <!-- kõigi postituste kustutamise nupp-->
          <button class="primary-button" @click="deleteAllPosts">
            Delete all
          </button>
        </div>
      </section>

      <aside class="side-panel"></aside>
    </section>
  </main>
</template>

<script>
export default {
  computed: {
    //võtab postitused vuexi storeist
    posts() {
      return this.$store.state.posts
    },

    //võtab veateate vuexi storeist
    error() {
      return this.$store.state.error
    }
  },
//lehe avamisel laeb postitused
  mounted() {
    this.$store.dispatch('loadPosts')
  },

  methods: {
    //muudab kuupäeva formaati
    formatDate(value) {
      if (!value) return ''
//eraldab aasta kuu ja päeva
      const parts = value.substring(0, 10).split('-')

      if (parts.length !== 3) return value

      const date = new Date(
        Number(parts[0]), //aasta
        Number(parts[1]) - 1, // kuu 
        Number(parts[2]) //päev
      )
//kuvab kuupäeva näiteks dec 13, 2026
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    },
//kasutaja väljalogimine
    async logout() {
      try {
        //saadab väljalogimisepäringu serverile
        const response = await fetch('http://localhost:3000/api/logout', {
          method: 'POST',
          credentials: 'include'
        })
//eduka väljalogimise korral suunab sisselogimislehele
        if (response.ok) {
          this.$router.push('/login')
        }
      } catch (error) {
        console.error('Logout failed:', error)
      }
    },
//kõigi postituste kustutamine
    async deleteAllPosts() {
      //küsib kas tahad
      if (!confirm('Are you sure you want to delete all posts?')) {
        return
      }
//käivitab kustutamise
      await this.$store.dispatch('deleteAllPosts')
    }
  }
}
</script>
