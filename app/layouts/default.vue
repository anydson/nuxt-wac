<script setup lang="ts">
import {computed} from 'vue'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import en from 'element-plus/es/locale/lang/en'
import AppHeader from "~/components/AppHeader.vue"
import AppFooter from "~/components/AppFooter.vue"

const {locale} = useI18n()
const eleLocale = computed(() => (locale.value === 'zh-cn' ? zhCn : en))
</script>

<template>
  <el-config-provider :locale="eleLocale">
    <el-container>
      <el-header>
        <AppHeader/>
      </el-header>
      <el-main>
        <slot/>
      </el-main>
      <el-footer>
        <AppFooter/>
      </el-footer>
    </el-container>
  </el-config-provider>
</template>

<style scoped lang="scss">
.el-container {
  background-color: #000000;
  background-image: url("/img/app_bg.webp");
  background-repeat: no-repeat;
  background-attachment: fixed;
  background-size: 100%;
  background-position: bottom;

  .el-header {
    width: 100%;
    min-height: 5rem;
    height: 5rem;
  }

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

  .el-footer {
    height: auto;
    min-height: 12.5rem;
    display: inline-flex;
    justify-content: center;
    align-items: center;
  }
}
</style>