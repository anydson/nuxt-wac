<script setup lang="ts">
interface PropsUrl {
  url: string;
  str: string;
}

const policeNo: string = "50010302505180"
const currentYear: number = new Date().getFullYear()
const copyright: string = `Copyright &copy; ${currentYear} FanPin.`
const urlPros: PropsUrl[] = [
  {
    url: "//beian.miit.gov.cn",
    str: "渝ICP备2021007274号-1"
  },
  {
    url: `//www.beian.gov.cn/portal/registerSystemInfo?recordcode=${policeNo}`,
    str: `渝公网安备${policeNo}号`
  },
  {
    url: "//www.12377.cn",
    str: "违法和不良信息举报中心"
  }
]
const browserTip: string = "建议您使用Edge 85+、Chrome 85+、Firefox 79+、Safari 14.1+、360极速模式等主流浏览器浏览本网站"
</script>

<template>
  <el-footer>
    <el-row>
      <el-col>
        <span v-html="copyright"/>
      </el-col>
    </el-row>
    <el-row>
      <el-col>
        <el-link v-for="item in urlPros" :href="item.url" :underline="false" target="_blank">
          {{ item.str }}
        </el-link>
      </el-col>
    </el-row>
    <el-row>
      <el-col>
        <span>{{ browserTip }}</span>
      </el-col>
    </el-row>
  </el-footer>
</template>

<style scoped lang="scss">
$color-white: #ffffff;

.el-footer {
  margin: auto;
  width: 80vw;
  max-width: 80vw;
  min-width: 64rem;
  min-height: 12.5rem;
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