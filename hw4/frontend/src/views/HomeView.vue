<template>
  <div class="home">
    <HeaderComponent/>
    <PostComponent v-for="post in postList" :post="post" />
    <FooterComponent/>
  </div>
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
