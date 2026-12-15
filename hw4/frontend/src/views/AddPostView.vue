<template>
  <HeaderComponent/>
  <div class="center">
    <div class="form">
      <h3>Add a Post</h3>
      <label for="body">Body: </label>
      <input name="body" type="text" id="body" required v-model="post.body" />
      <button @click="addPost" class="addPost">Add Post</button>
    </div>
  </div>
  <FooterComponent/>
</template>

<script>
import FooterComponent from '@/components/FooterComponent.vue';
import HeaderComponent from '@/components/HeaderComponent.vue';

export default {
  name: "AddPost",
  components: {
    HeaderComponent, FooterComponent
  },
  data() {
    return {
      post: {
        body: ""
      },
    };
  },
  methods: {
    addPost() {
      var data = {
        body: this.post.body,
      };
      fetch("http://localhost:3000/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(data),
      })
      .then((response) => {
        if (response.status === 401) {
          this.$router.push("/login");
          return;
        }
        this.$router.push("/");
      })
      .catch((e) => {
        console.log(e);
        console.log("error");
      });
    },
  },
};
</script>

<style>

.center {
    display: flex;
    flex-direction: row;
    justify-content: center;
}

.form {
  margin: 1em;
  padding: 1em;
  background-color: #d8d8d8;
  border-radius: 5px;
}

</style>