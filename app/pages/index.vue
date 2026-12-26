<script setup lang="ts">
interface GamesPros {
  gameName: string;
  gameImgUrl: string;
}

const propsGames: GamesPros[] = [
  {
    gameName: "暗影突袭《Raid: Shadow Legends》",
    gameImgUrl: "/img/games/shadow_legends.webp",
  },
  {
    gameName: "白银之城《Silver Palace》",
    gameImgUrl: "/img/games/silver_palace.webp",
  },
  {
    gameName: "部落冲突《Clash of Clans》",
    gameImgUrl: "/img/games/clash_of_clans.webp",
  },
  {
    gameName: "初音未来缤纷舞台《HATSUNE MIKU: COLORFUL STAGE》",
    gameImgUrl: "/img/games/hatsune_colorful_stage.webp",
  },
  {
    gameName: "光遇《Sky: Children of the Light》",
    gameImgUrl: "/img/games/sky_children_of_the_light.webp",
  },
  {
    gameName: "海贼王赏金猎人《ONE PIECE Bounty Rush》",
    gameImgUrl: "/img/games/one_piece_bounty_rush.webp",
  },
  {
    gameName: "薑餅人王國《CookieRun: Kingdom》",
    gameImgUrl: "/img/games/cookie_run_kingdom.webp",
  },
  {
    gameName: "绝区零《Zenless Zone Zero》",
    gameImgUrl: "/img/games/zenless_zone_zero.webp",
  },
  {
    gameName: "骷髅女孩《Skullgirls》",
    gameImgUrl: "/img/games/skullgirls.webp",
  },
  {
    gameName: "明日方舟: 終末地《Arknight: Endfield》",
    gameImgUrl: "/img/games/arknights_endfield.webp",
  },
  {
    gameName: "命运——冠位指定《Fat/Grand Order》",
    gameImgUrl: "/img/games/fate_grand_order.webp",
  },
  {
    gameName: "赛马娘《Pretty Derby》",
    gameImgUrl: "/img/games/pretty_derby.webp",
  },
  {
    gameName: "我独自升级《Solo Leveling ARISE》",
    gameImgUrl: "/img/games/solo_leveing_arise.webp",
  },
  {
    gameName: "异环《NTE: Neverness to Everness》",
    gameImgUrl: "/img/games/nte_neverness_to_everness.webp",
  },
  {
    gameName: "原神《Genshin Impact》",
    gameImgUrl: "/img/games/genshin_impact.webp",
  }
]
const siteConfig = useSiteConfig()

useHead({
  titleTemplate: `%s - ${siteConfig.name}`,
  title: '首页',
  meta: [
    { name: 'description', content: `Welcome to ${siteConfig.name}` },
    { property: 'og:title', content: `首页 | ${siteConfig.name}` },
    { property: 'og:description', content: `Welcome to ${siteConfig.name}` }
  ]
})
</script>

<template>
  <div class="app-index">
    <el-carousel class="index-carousel">
      <el-carousel-item v-for="item in 4" :key="item">
        <img :src="`/img/carousel/${item}.webp`" class="carousel-img" :alt="`图片${item}`"/>
      </el-carousel-item>
    </el-carousel>
    <div class="game-on-sale">
      <img src="/img/game_on_sale.webp" alt="在售游戏"/>
    </div>
    <template v-for="(item, index) in propsGames">
      <el-row :gutter="20" :key="index" v-if="index % 4 == 0">
        <template v-for="i in 4">
          <el-col :span="6" v-if="propsGames[i + index - 1] != null">
            <el-card>
              <el-image :src="propsGames[i + index - 1]?.gameImgUrl" fit="cover"
                        :alt="propsGames[i + index - 1]?.gameName"/>
              <template #footer>{{ propsGames[i + index - 1]?.gameName }}</template>
            </el-card>
          </el-col>
        </template>
      </el-row>
    </template>
  </div>
</template>

<style scoped lang="scss">
.app-index {
  overflow: hidden;

  .index-carousel {
    width: 100%;
    aspect-ratio: 16 / 9;
    height: auto !important;
    margin-bottom: 20px;

    &:deep(.el-carousel__container) {
      height: 100% !important;
    }

    .carousel-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .el-carousel__item:nth-child(2n) {
      background-color: #99a9bf;
    }

    .el-carousel__item:nth-child(2n + 1) {
      background-color: #d3dce6;
    }
  }

  .game-on-sale {
    display: inline-flex;
    flex: 1;
    justify-content: center;
    align-items: center;
    width: 100%;

    img {
      width: auto;
      height: 8rem;
    }
  }

  .el-row {
    padding: 1.25rem;
    margin-bottom: 20px;

    &:last-child {
      margin-bottom: 0;
    }

    .el-col {
      border-radius: 0.25rem;

      .el-card {
        background-color: transparent;

        :deep(.el-card__body) {
          padding: 0;

          .el-image {
            width: 100%;
            aspect-ratio: 4 / 3;
            height: auto;
          }
        }

        :deep(.el-card__footer) {
          border-top: none;
          overflow: hidden;
          text-align: center;
          white-space: nowrap;
          text-overflow: ellipsis;
        }
      }
    }

    .grid-content {
      border-radius: 4px;
      min-height: 36px;
      background-color: #fff;
    }
  }
}
</style>