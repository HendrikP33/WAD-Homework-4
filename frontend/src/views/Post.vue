
<template>
  <main class="page-shell centered-page">
    <section class="page-panel">
      <div class="form-card">
        <h1>A Post</h1>
    <!-- kuvab veateate või laadimisteksti -->
        <p v-if="error">{{ error }}</p>
        <p v-else-if="loading">Loading post...</p>

          <!-- postituse muutmise vorm-->
        <form v-else-if="post" @submit.prevent="updatePost">
          <label for="body">Body</label>
          <textarea
            id="body"
            v-model="postBody"
            required
          ></textarea>
        <!--muutmise ja kustutamise nupud -->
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
    //komponendi algsed väärtused
    return {
      postBody: '',
      loading: true
    }
  },

  computed: {
    //võtab postituse vuexi storest
    post() {
      return this.$store.state.post
    },
//võtab veateate vuexi storeist
    error() {
      return this.$store.state.error
    }
  },
//lehe avamisel laeb postituse
  async mounted() {
    await this.loadPost()
  },

  methods: {
    //postituse laadimine
    async loadPost() {
      this.loading = true
//otsib postituse ID järgi
      await this.$store.dispatch('loadPost', this.$route.params.id)
//paneb postituse taktsi tekstiväljale
      if (this.post) {
        this.postBody = this.post.body
      }

      this.loading = false
    },
//postituse uuendamine
    async updatePost() {
      await this.$store.dispatch('updatePost', {
        id: this.$route.params.id,
        body: this.postBody
      })
//eduka uuendamise korral läheb avalehele
      if (!this.error) {
        this.$router.push('/')
      }
    },
//postituse kustutamine
    async deletePost() {
      //küsib kinnitust
      if (!confirm('Are you sure you want to delete this post?')) {
        return
      }

      await this.$store.dispatch('deletePost', this.$route.params.id)
//eduka kustutamise korral läheb avalehele
      if (!this.error) {
        this.$router.push('/')
      }
    },
//läheb tagasi avalehele
    cancel() {
      this.$router.push('/')
    }
  }
}
</script>
