<script setup lang="ts">
import OsAside from "~/components/OsAside.vue";

definePageMeta({
  robots: false,
})
</script>

<template>
  <el-container class="common-layout">
    <el-header>
      <AppHeader/>
    </el-header>
    <el-container class="common-layout-main">
      <el-aside>
        <OsAside/>
      </el-aside>
      <el-container>
        <el-main>
          <slot/>
        </el-main>
        <el-footer>
          <AppFooter/>
        </el-footer>
      </el-container>
    </el-container>
  </el-container>
</template>

<style scoped lang="scss">
.common-layout {
  background-color: #000000;

  .el-header {
    width: 100%;
    min-height: 5rem;
    height: 5rem;
  }

  .common-layout-main {
    .el-aside {
      height: 100%;
      width: calc(100% - 80vw);
      min-height: calc(100vh - 5rem);
      border-right: black solid 1px;
      background: rgba(255, 255, 255, 0.75);
      padding: 1rem;
    }

    .el-main {
      width: 80vw;
      min-width: 80vw;
      background: rgba(255, 255, 255, 0.75);
      background-size: 50% auto;
    }

    .el-footer {
      height: auto;
      min-height: 6rem;
      display: inline-flex;
      justify-content: center;
      align-items: center;
    }
  }
}
</style>