<template>
  <HeaderComponent/>
  <div class="center">
  <div class="post">
    <div class="form">
      <h3>A Post</h3>
      <label for="body">Body: </label>
      <input name="body" type="text" id="body" required v-model="post.body" />
    </div>
    <div class="buttons">
      <button @click="updatePost" class="updatePost">Update Post</button>
      <button @click="deletePost" class="deletePost">Delete Post</button>
    </div>
  </div>
  </div>
  <FooterComponent/>
</template>


<script>
import FooterComponent from '@/components/FooterComponent.vue';
import HeaderComponent from '@/components/HeaderComponent.vue';

export default {
  name: "PostView",
  components: {
    HeaderComponent, FooterComponent
  },
  data() {
    return {
      post: {
        id: "",
        body: "",
        date: ""
      },
    };
  },
  methods: {
    fetchAPost(id) {
      fetch(`http://localhost:3000/posts/${id}`, {
        credentials: "include",
      })
        .then((response) => response.json())
        .then((data) => (this.post = data))
        .catch((err) => console.log(err.message));
    },
    updatePost() {
      fetch(`http://localhost:3000/posts/${this.post.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(this.post),
      })
        .then(() => {
          this.$router.push("/");
        })
        .catch((e) => {
          console.log(e);
        });
    },
    deletePost() {
      fetch(`http://localhost:3000/posts/${this.post.id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
      })
        .then(() => {
          this.$router.push("/");
        })
        .catch((e) => {
          console.log(e);
        });
    },
  },
  mounted() {
    this.fetchAPost(this.$route.params.id);
  },
};
</script>

<style>

.post {
  display: flex;
  flex-direction: column;
  margin: 1em;
  padding: 1em;
  background-color: #d8d8d8;
  border-radius: 5px;
}

.form {
  margin-bottom: 1em;
}

.buttons {
  display: flex;
  flex-direction: row;
}

.center {
  display: flex;
  flex-direction: row;
  justify-content: center;
}

</style>