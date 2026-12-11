import { defineConfig } from 'vitepress'

// GitHub Pages 的项目站点部署在 /<repo-name>/ 子路径下，
// 由 Actions 通过 --base=$BASE_PATH 注入，本地预览默认使用 '/'。
const base = process.env.BASE_PATH ?? '/'

export default defineConfig({
  base,
  lang: 'zh-CN',
  title: '@beizi/adapter_biz 集成文档',
  description:
    'BZ 广告 SDK 的 GroMore（穿山甲聚合）自定义 Adapter 集成文档：配置、初始化、开屏、插屏、激励视频、原生模板与原生自渲染',
  lastUpdated: true,
  // GitHub Pages 是纯静态托管，不做无扩展名重写，因此保留 .html 链接
  cleanUrls: false,
  head: [
    ['meta', { name: 'theme-color', content: '#3451b2' }],
    ['meta', { name: 'generator', content: 'VitePress' }]
  ],
  themeConfig: {
    logo: undefined,
    siteTitle: 'adapter_biz 集成文档',
    nav: [
      { text: '首页', link: '/' },
      { text: '文档总览', link: '/README' },
      { text: '开始接入', link: '/01-配置', activeMatch: '/0[12]-' },
      { text: '广告形态', link: '/03-开屏广告', activeMatch: '/0[3-8]-' },
      { text: '排查与上线', link: '/09-常见问题', activeMatch: '/(09|10)-' }
    ],
    sidebar: [
      {
        text: '指南',
        items: [
          { text: '文档总览', link: '/README' },
          { text: '01 配置', link: '/01-配置' },
          { text: '02 初始化', link: '/02-初始化' }
        ]
      },
      {
        text: '广告形态',
        collapsed: false,
        items: [
          { text: '03 开屏广告', link: '/03-开屏广告' },
          { text: '04 插屏广告', link: '/04-插屏广告' },
          { text: '05 激励视频广告', link: '/05-激励视频广告' },
          { text: '06 原生广告（公共）', link: '/06-原生广告' },
          { text: '07 原生模板广告', link: '/07-原生模板广告' },
          { text: '08 原生自渲染广告', link: '/08-原生自渲染广告' }
        ]
      },
      {
        text: '支持',
        items: [
          { text: '09 常见问题', link: '/09-常见问题' },
          { text: '10 上线前检查', link: '/10-上线前检查' }
        ]
      }
    ],
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    lastUpdatedText: '最后更新',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    sidebarMenuLabel: '目录',
    returnToTopLabel: '返回顶部',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
          modal: {
            displayDetails: '显示详细列表',
            resetButtonTitle: '清除查询条件',
            backButtonTitle: '关闭搜索',
            noResultsText: '无法找到相关结果',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭'
            }
          }
        }
      }
    },
    footer: {
      message: '本文档依据 CustomAdapterApp 插件工程整理',
      copyright: '@beizi/adapter_biz 集成文档'
    }
  }
})
