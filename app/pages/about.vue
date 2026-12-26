<script setup lang="ts">
const siteConfig = useSiteConfig()

useHead({
  titleTemplate: `%s - ${siteConfig.name}`,
  title: '关于',
  meta: [
    { name: 'description', content: `Welcome to ${siteConfig.name}` },
    { property: 'og:title', content: `关于 | ${siteConfig.name}` }
  ]
})
</script>

<template>
  <div class="app-about">
    <el-splitter>
      <el-splitter-panel size="15%">
        <div>联系我们</div>
      </el-splitter-panel>
      <el-splitter-panel :min="200">
        <div>
          E-Mail: <el-link href="mailto:admin@woaicc.com" target="_blank" underline="never">admin@woaicc.com</el-link>
        </div>
      </el-splitter-panel>
    </el-splitter>
  </div>
</template>

<style scoped lang="scss">
.app-about {
  padding: 1.25rem;
}
</style>