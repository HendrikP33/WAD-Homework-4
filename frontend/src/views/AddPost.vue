
<template>
  <main class="page-shell centered-page">
    <section class="page-panel">
      <div class="form-card">
        <h1>Add Post</h1>

        <!-- Vormi esitamisel käivitatakse addPost funktsioon -->
        <form @submit.prevent="addPost">
  <div class="body-field">
    <label for="body">Body:</label>
    <!-- postituse jaoks teksti sisestusväli -->
    <textarea
      id="body"
      v-model="body"
      placeholder="Body:"
      rows="1"
      required
    ></textarea>
  </div>

          <!-- nupp, et postitus lisada -->
  <button type="submit">Add</button>
</form>

        <!-- veateade ss kui error sisaldab väärtust -->
        <p v-if="error">{{ error }}</p>
      </div>
    </section>
  </main>
</template>

<script>
export default {
  data() {
    return {
      //salvestab kasutaja sisestatud postituse teksti, algväärtus lic tühi sõne
      body: ''
    }
  },

  computed: {
    error() {
      return this.$store.state.error
    }
  },

  methods: {
    // muudab tekstivälja kõrgust vastavalt sisule
    resizeTextarea() {
      const textarea = this.$refs.bodyInput
      textarea.style.height = 'auto'
      textarea.style.height = textarea.scrollHeight + 'px'
    },

    // uue postituse isamise funktsioon
    async addPost() {
      // käivitab vuex storeis oleva addPosti actioni, annab sellele kasutaja sisestatud
      // teksti ja ootab ss tegevuse lõpetamist
      await this.$store.dispatch('addPost', this.body)

      // kotnrollib, et veateadet ei oleks
      if (!this.error) {
        // suunab kasutaja tagasi avalehele
        this.$router.push('/')
      }
    }
  }
}
</script>
