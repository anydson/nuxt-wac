<script setup lang="ts">
const {locale, locales} = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()

const availableLocales = computed(() => {
  return locales.value.filter(i => i.code !== locale.value)
})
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
      >
        <el-menu-item>
          <NuxtLink :to="localePath('/')" class="el-link el-link--default">
            {{ $t('header.menus.home') }}
          </NuxtLink>
        </el-menu-item>
        <el-sub-menu>
          <template #title>{{ $t('header.menus.product.index') }}</template>
          <el-menu-item>
            <NuxtLink :to="localePath('/products/voucher')" class="el-link el-link--default">
              {{ $t('header.menus.product.voucher') }}
            </NuxtLink>
          </el-menu-item>
          <el-menu-item>
            <NuxtLink :to="localePath('/products/goods')" class="el-link el-link--default">
              {{ $t('header.menus.product.goods') }}
            </NuxtLink>
          </el-menu-item>
        </el-sub-menu>
        <el-menu-item>
          <NuxtLink :to="localePath('/about')" class="el-link el-link--default">
            {{ $t('header.menus.about') }}
          </NuxtLink>
        </el-menu-item>
      </el-menu>
    </div>
    <div class="header-right">
      <el-dropdown popper-class="popper-language">
        <i class="iconfont icon-language"></i>
        <template #dropdown>
          <el-dropdown-menu trigger="click">
            <el-dropdown-item v-for="locale in availableLocales" :command="locale.code">
              <NuxtLink :key="locale.code" :to="switchLocalePath(locale.code)" class="el-link el-link--default">
                {{ locale.name }}
              </NuxtLink>
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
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

    .el-menu-header {
      height: 5rem;
      font-weight: 500;
      border-bottom: none;
      line-height: 5rem;
    }
  }

  .header-right {
    .iconfont {
      width: 1.5rem;
      height: 1.5rem;
      font-size: 1.5rem;
      color: $color-white;
    }
  }
}

.el-menu--horizontal {
  .el-menu-item {
    :deep(.el-link) {
      color: $color-white !important;

      &:hover, &:focus {
        color: #ffd04b !important;
      }
    }
  }
}

.el-dropdown-menu {
  background-color: black;

  :deep(.el-dropdown-menu__item) {
    background-color: black;
    color: $color-white !important;

    &:not(.is-disabled) {
      &:hover, &:focus {
        background-color: transparent;
        color: #ffd04b !important;
      }
    }

    .el-link {
      color: $color-white !important;

      &:hover, &:focus {
        color: #ffd04b !important;
      }
    }
  }
}
</style>