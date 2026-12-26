<script setup lang="ts">

// const logoSrc = import('~/assets/images/logo.png');
// const logoUrl = (await logoSrc).default
import { computed, ref } from 'vue'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import en from 'element-plus/es/locale/lang/en'
import AppHeader from "~/components/AppHeader.vue"
import AppFooter from "~/components/AppFooter.vue"

const language = ref('zh-cn')
const locale = computed(() => (language.value === 'zh-cn' ? zhCn : en))
</script>

<template>
  <div class="common-layout">
    <el-config-provider :locale="locale">
      <el-container>
        <AppHeader/>
        <el-main>
          <slot/>
        </el-main>
        <AppFooter/>
      </el-container>
    </el-config-provider>
  </div>
</template>

<style scoped lang="scss">
.common-layout {
  .el-container {
    flex-direction: column;
    height: 100%;
    width: 100%;
    background-color: #000000;
    background-image: url("/img/app_bg.webp");
    background-repeat: no-repeat;
    background-attachment: fixed;
    background-size: 100%;
    background-position: bottom;

    .el-main {
      margin: auto;
      padding: 0 0 20rem 0;
      width: 80vw;
      max-width: 80vw;
      min-width: 64rem;
      min-height: calc(100vh - 17.5rem);
      height: 100%;
      background: rgba(255, 255, 255, 0.75) url('/img/bg_rw.webp') no-repeat right bottom;
      background-size: 50% auto;
      border-radius: 0 0 1rem 1rem;
    }
  }
}
</style>