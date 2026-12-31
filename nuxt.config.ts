// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: {
    enabled: true
  },
  nitro: {
    preset: 'cloudflare_module'
  },
  modules: [
    '@element-plus/nuxt',
    '@nuxtjs/i18n',
    '@nuxtjs/seo'
  ],
  i18n: {
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en-US.json' },
      { code: 'zh-cn', language: 'zh-CN', name: '简体中文', file: 'zh-cn.json' }
    ],
    langDir: '../app/locales/',
    defaultLocale: 'zh-cn',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
      fallbackLocale: 'zh-cn'
    }
  },
  css: [
    '~/assets/scss/common.scss'
  ],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "~/assets/scss/element.scss" as element;`,
        },
      },
    },
  },
  elementPlus: {
    icon: 'ElIcon',
    importStyle: 'scss',
    themes: ['dark'],
  },
  site: {
    name: '凡品FanPin【新月云】',
  },
  app: {
    head: {
      charset: 'utf-16',
      viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
      link: [
          { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
          { rel: 'stylesheet', href: 'https://at.alicdn.com/t/c/font_732816_mq9sfpips4f.css' },
      ],
      script: [
        { innerHTML: `/** Google统计 AND 百度统计 AND Microsoft Clarity **/
        window.dataLayer = window.dataLayer || [];
        var _hmt = _hmt || [];
        (function () {
            var hm = document.createElement("script");
            hm.src = "https://hm.baidu.com/hm.js?8256d4dba8b2d771ee7b8fbab3a6df7d";
            var gl = document.createElement("script");
            gl.src = "https://www.googletagmanager.com/gtag/js?id=G-MJ875WYP0C";
            var s = document.getElementsByTagName("script")[0];
            s.parentNode.insertBefore(hm, s);
            s.parentNode.insertBefore(gl, s);
            dataLayer.push('js', new Date());
            dataLayer.push('config', 'G-MJ875WYP0C');
        })();
        (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "kscdqn6f2x");`}
      ]
    },
  },
})
