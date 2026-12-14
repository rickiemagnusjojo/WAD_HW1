<template>
  <HeaderComponent/>
  <div class="home">
    <div class="sidebar"></div>
    <div class="posts">
      <div class="buttons">
        <button @click='addPost'>Add post</button>
        <button @click='deleteAll'>Delete all posts</button>
      </div>
      <PostComponent v-for="post in postList" :post="post" />
    </div>
    <div class="sidebar"></div>
  </div>
  <FooterComponent/>
</template>

<script>
import FooterComponent from '@/components/FooterComponent.vue';
import HeaderComponent from '@/components/HeaderComponent.vue';
import PostComponent from '@/components/PostComponent.vue';


export default {
  name: 'HomeView',
  components: {
    HeaderComponent, PostComponent, FooterComponent
  },
  data() {
    return {
      postList: []
    }
  },
  methods: {
    addPost() {
      this.$router.push("/addpost");
    },
    deleteAll() {
      fetch("http://localhost:3000/posts", {
        method: "DELETE"
      })
      .then((response) => {
        console.log(response.data);
        this.$router.push("/");
      })
      .catch((e) => {
        console.log(e);
        console.log("error");
      });
    }
  },
  async mounted() {
    try {
      const response = await fetch('http://localhost:3000/posts');

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      this.postList = await response.json();
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  }
}
</script>

<style>
* {
    box-sizing: border-box;
}

body {
  font-family: "Consolas", monospace;
  margin: 0;
}

.home {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 10px;
  margin-top: 10px;
  margin-bottom: 10px;
}

.sidebar {
  background-color: lightblue;
  border-radius: 5px;
  width: 10%;
}

.buttons {
  display: flex;
  justify-content: space-around;
  gap: 10px;
}

.posts {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
