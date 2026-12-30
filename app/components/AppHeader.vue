<script setup lang="ts">

</script>

<template>
  <el-header>
    <div class="header-left">
      <el-image src="/logo.png" class="app-logo">
        <template #placeholder>
          <div class="image-slot">Loading<span class="dot">...</span></div>
        </template>
      </el-image>
    </div>
    <div class="header-center">
      <el-menu
          default-active="1"
          class="el-menu-header"
          mode="horizontal"
          background-color="#000"
          text-color="#fff"
          active-text-color="#ffd04b"
          :ellipsis="false"
          :router="true"
      >
        <el-menu-item index="/">{{ $t('header.menus.home')}}</el-menu-item>
        <el-sub-menu index="/products">
          <template #title>{{ $t('header.menus.product.index')}}</template>
          <el-menu-item index="/products/voucher">{{ $t('header.menus.product.voucher')}}</el-menu-item>
          <el-menu-item index="/products/goods">{{ $t('header.menus.product.goods')}}</el-menu-item>
        </el-sub-menu>
        <el-menu-item index="/about">{{ $t('header.menus.about')}}</el-menu-item>
      </el-menu>
    </div>
    <div class="header-right"></div>
  </el-header>
</template>

<style scoped lang="scss">
$color-white: #ffffff;

.el-header {
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 100%;
  min-height: 5rem;
  height: 5rem;
  color: $color-white;
  background-color: black;
  border-bottom: 1px solid #3B2B42;

  .header-left, .header-right {
    flex: 1;
    display: flex;
    align-items: center;
    min-width: 0;
    height: 100%;
  }

  .header-left {
    display: flex;
    justify-content: center;
    align-items: center;

    .app-logo {
      width: 5rem;
      height: 5rem;
      object-fit: contain;
      background-color: $color-white;
    }
  }

  .header-center {
    flex: 0 1 80vw;
    display: flex;
    align-items: center;
    max-width: 80vw;
    min-width: 64rem;
  }

  .el-menu-header {
    height: 5rem;
    font-weight: 500;
    border-bottom: none;
    line-height: 5rem;
  }
}
</style>