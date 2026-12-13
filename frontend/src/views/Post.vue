
<template>
  <main class="page-shell centered-page">
    <section class="page-panel">
      <div class="form-card">
        <h1>A Post</h1>

        <p v-if="error">{{ error }}</p>
        <p v-else-if="loading">Loading post...</p>

        <form v-else-if="post" @submit.prevent="updatePost">
          <label for="body">Body</label>
          <textarea
            id="body"
            v-model="postBody"
            required
          ></textarea>

          <div class="post-buttons">
            <button type="submit">Update</button>
            <button type="button" @click="deletePost">Delete</button>
          </div>
        </form>
      </div>
    </section>
  </main>
</template>

<script>
export default {
  data() {
    return {
      postBody: '',
      loading: true
    }
  },

  computed: {
    post() {
      return this.$store.state.post
    },

    error() {
      return this.$store.state.error
    }
  },

  async mounted() {
    await this.loadPost()
  },

  methods: {
    async loadPost() {
      this.loading = true

      await this.$store.dispatch('loadPost', this.$route.params.id)

      if (this.post) {
        this.postBody = this.post.body
      }

      this.loading = false
    },

    async updatePost() {
      await this.$store.dispatch('updatePost', {
        id: this.$route.params.id,
        body: this.postBody
      })

      if (!this.error) {
        this.$router.push('/')
      }
    },

    async deletePost() {
      if (!confirm('Are you sure you want to delete this post?')) {
        return
      }

      await this.$store.dispatch('deletePost', this.$route.params.id)

      if (!this.error) {
        this.$router.push('/')
      }
    },

    cancel() {
      this.$router.push('/')
    }
  }
}
</script>
