import { createStore } from 'vuex'

export default createStore({
  state: {
    posts: [],
    post: null,
    error: ''
  },

  getters: {
  },

  mutations: {
    setPosts(state, posts) {
      state.posts = posts
    },

    setPost(state, post) {
      state.post = post
    },

    setError(state, error) {
      state.error = error
    }
  },

  actions: {
    async loadPosts({ commit }) {
      try {
        const response = await fetch('http://localhost:3000/api/posts', {
          credentials: 'include'
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Could not load posts')
        }

        commit('setPosts', data)
        commit('setError', '')
      } catch (error) {
        commit('setError', error.message)
      }
    },

    async loadPost({ commit }, id) {
      try {
        const response = await fetch(
          'http://localhost:3000/api/posts/' + id,
          {
            credentials: 'include'
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Could not load post')
        }

        commit('setPost', data)
        commit('setError', '')
      } catch (error) {
        commit('setError', error.message)
      }
    },

    async addPost({ commit, dispatch }, body) {
      try {
        const response = await fetch('http://localhost:3000/api/posts', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          credentials: 'include',
          body: JSON.stringify({ body })
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Could not add post')
        }

        commit('setError', '')
        await dispatch('loadPosts')
      } catch (error) {
        commit('setError', error.message)
      }
    },

    async updatePost({ commit, dispatch }, post) {
      try {
        const response = await fetch(
          'http://localhost:3000/api/posts/' + post.id,
          {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({ body: post.body })
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Could not update post')
        }

        commit('setError', '')
        await dispatch('loadPosts')
      } catch (error) {
        commit('setError', error.message)
      }
    },

    async deletePost({ commit, dispatch }, id) {
      try {
        const response = await fetch(
          'http://localhost:3000/api/posts/' + id,
          {
            method: 'DELETE',
            credentials: 'include'
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Could not delete post')
        }

        commit('setError', '')
        await dispatch('loadPosts')
      } catch (error) {
        commit('setError', error.message)
      }
    },

    async deleteAllPosts({ commit, dispatch }) {
      try {
        const response = await fetch('http://localhost:3000/api/posts', {
          method: 'DELETE',
          credentials: 'include'
        })

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Could not delete posts')
        }

        commit('setError', '')
        await dispatch('loadPosts')
      } catch (error) {
        commit('setError', error.message)
      }
    }
  },

  modules: {
  }
})