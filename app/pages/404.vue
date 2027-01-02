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

definePageMeta({
  layout: false,
})
</script>

<template>
  <div class="app-404">
    <h1>404 - {{ $t('error404.pageH1') }}</h1>
    <p>{{ $t('error404.pageMessage') }}</p>
    <NuxtLink to="/">{{ $t('error404.pageBtnText') }}</NuxtLink>
  </div>
</template>

<style scoped lang="scss">
.app-404 {
  width: 100%;
  min-height: 100vh;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
</style>