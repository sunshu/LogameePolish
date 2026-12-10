import { defineConfig } from 'wxt';

export default defineConfig({
  extensionApi: 'chrome',
  modules: ['@wxt-dev/module-react'],
  manifest: {
    name: 'Logamee Polish',
    description: 'Logamee 课程阅读体验增强：前后台自动滚动、稍后阅读进度书签、恢复右键与页内快捷工具',
    version: '0.2.0',
    permissions: ['storage', 'tabs', 'contextMenus'],
    host_permissions: ['https://www.logamee.com/*', 'https://logamee.com/*'],
    icons: {
      16: 'icon/16.png',
      32: 'icon/32.png',
      48: 'icon/48.png',
      128: 'icon/128.png',
    },
    action: {
      default_title: 'Logamee Polish',
      default_icon: {
        16: 'icon/16.png',
        32: 'icon/32.png',
        48: 'icon/48.png',
        128: 'icon/128.png',
      },
    },
  },
});
