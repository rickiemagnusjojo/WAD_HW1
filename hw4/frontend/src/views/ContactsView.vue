<template>
  <HeaderComponent/>
  <div class="contacts">
    <h2>Contact us</h2>
    <p>Email: postit@example.com</p>
    <p>Phone: +372 555 5555</p>
    <p>Address: Narva mnt 18, Tartu, Estonia</p>
  </div>
  <FooterComponent/>
</template>

<script>
import HeaderComponent from '@/components/HeaderComponent.vue';
import FooterComponent from '@/components/FooterComponent.vue';

export default {
  name: 'ContactsView',
  components: { HeaderComponent, FooterComponent }
}
</script>

<style>
.contacts {
  text-align: center;
  margin: 40px auto;
}
</style>