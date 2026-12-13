
<template>
  <main class="page-shell">
    <section class="feed-layout">
      <aside class="side-panel"></aside>

      <section class="posts">
        <button class="primary-button logout-button" @click="logout">
          Logout
        </button>

        <p v-if="error">{{ error }}</p>
        <p v-else-if="posts.length === 0">
          There are no posts yet.
        </p>

        <router-link
          v-for="post in posts"
          :key="post.id"
          :to="'/post/' + post.id"
          class="post"
        >
          <time>{{ formatDate(post.date) }}</time>
          <p>{{ post.body }}</p>
        </router-link>

        <div class="home-actions">
          <router-link to="/add-post" class="primary-button">
            Add post
          </router-link>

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
    posts() {
      return this.$store.state.posts
    },

    error() {
      return this.$store.state.error
    }
  },

  mounted() {
    this.$store.dispatch('loadPosts')
  },

  methods: {
    formatDate(value) {
      if (!value) return ''

      const parts = value.substring(0, 10).split('-')

      if (parts.length !== 3) return value

      const date = new Date(
        Number(parts[0]),
        Number(parts[1]) - 1,
        Number(parts[2])
      )

      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    },

    async logout() {
      try {
        const response = await fetch('http://localhost:3000/api/logout', {
          method: 'POST',
          credentials: 'include'
        })

        if (response.ok) {
          this.$router.push('/login')
        }
      } catch (error) {
        console.error('Logout failed:', error)
      }
    },

    async deleteAllPosts() {
      if (!confirm('Are you sure you want to delete all posts?')) {
        return
      }

      await this.$store.dispatch('deleteAllPosts')
    }
  }
}
</script>
