<template>
    <article>
        <p>{{ post.date }}</p>
        <p>{{ post.body }}</p>
    </article>
</template>

<script>

export default {
    name: 'PostComponent',
    props: ['post'],
}

</script>

<style>
</style>