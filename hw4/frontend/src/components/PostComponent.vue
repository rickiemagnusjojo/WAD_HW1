<template>
    <a :href="'/post/' + post.id">
    <article>
        <p>{{ post.date }}</p>
        <p>{{ post.body }}</p>
    </article>
    </a>
</template>

<script>

export default {
    name: 'PostComponent',
    props: ['post'],
}

</script>

<style>
article {
  background-color: #d8d8d8;
  border-radius: 5px;
  padding: 10px;
  max-width: 100%;
}

a {
    color: black;
    text-decoration: none;
}

article:hover {
    background-color: #d0d0d0;
}

</style>