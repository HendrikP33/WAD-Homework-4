
<template>
  <main class="page-shell centered-page">
    <section class="page-panel">
      <div class="form-card">
        <h1>Add Post</h1>

        <form @submit.prevent="addPost">
  <div class="body-field">
    <label for="body">Body:</label>
    <textarea
      id="body"
      v-model="body"
      placeholder="Body:"
      rows="1"
      required
    ></textarea>
  </div>

  <button type="submit">Add</button>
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
      body: ''
    }
  },

  computed: {
    error() {
      return this.$store.state.error
    }
  },

  methods: {
    resizeTextarea() {
      const textarea = this.$refs.bodyInput
      textarea.style.height = 'auto'
      textarea.style.height = textarea.scrollHeight + 'px'
    },

    async addPost() {
      await this.$store.dispatch('addPost', this.body)

      if (!this.error) {
        this.$router.push('/')
      }
    }
  }
}
</script>
