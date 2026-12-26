<script setup lang="ts">
const siteConfig = useSiteConfig()

useHead({
  titleTemplate: `%s - ${siteConfig.name}`,
  title: '404',
  meta: [
    { name: 'description', content: `Welcome to ${siteConfig.name}` },
    { property: 'og:title', content: `404 | ${siteConfig.name}` },
    { name: 'robots', content: 'noindex' }
  ]
})
</script>

<template>
  <div class="app-404">
    <h1>404 - Page Not Found</h1>
    <p>Sorry, the page you are looking for does not exist.</p>
    <NuxtLink to="/">Go back to homepage</NuxtLink>
  </div>
</template>

<style scoped lang="scss">
.app-404 {
  padding: 1.25rem;
}
</style>