<script setup lang="ts">
const localePath = useLocalePath()
</script>

<template>
<div class="app-products-voucher">
  <NuxtLink :to="localePath('/ordering-system')" class="el-link el-link--default">
    {{ $t('header.menus.product.voucher') }}
  </NuxtLink>
</div>
</template>

<style scoped lang="scss">
.app-products-voucher {
  padding: 1.25rem;
}
</style>