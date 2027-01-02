<script setup lang="ts">
const policeNo: string = "50010302505180"
const currentYear: number = new Date().getFullYear()
</script>

<template>
  <div class="app-footer">
    <el-row>
      <el-col>
        <span v-html="$t('footer.copyright', { currentYear })"/>
      </el-col>
    </el-row>
    <el-row>
      <el-col>
        <el-link href="https://beian.miit.gov.cn" underline="never" target="_blank">
          {{ $t("footer.icp_filing_no") }}
        </el-link>
        <el-link :href="`https://www.beian.gov.cn/portal/registerSystemInfo?recordcode=${policeNo}`" underline="never" target="_blank">
          {{ $t("footer.public_security_record_no") }}
        </el-link>
        <el-link href="https://www.12377.cn" underline="never" target="_blank">
          {{ $t("footer.illegal_unhealthy_information") }}
        </el-link>
      </el-col>
    </el-row>
    <el-row>
      <el-col>
        <span>{{ $t('footer.browserTip') }}</span>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped lang="scss">
$color-white: #ffffff;

.app-footer {
  height: 100%;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.5rem;
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: $color-white;

  .el-link {
    color: $color-white;

    &:not(:last-child) {
      margin-right: 1rem;
    }

    &:link, &:hover, &:visited {
      color: $color-white;
    }
  }
}

</style>