import App from './App'
import util from 'utils/util';
import { screenOrientation } from '@/utils/screenOrientation.js';
Vue.prototype.$util = util;
Vue.prototype.$screenOrientation = screenOrientation;
// #ifndef VUE3
import Vue from 'vue'

// 多语言
import messages from './common/locale/index'

let i18nConfig = {
  locale:uni.getStorageSync('think-lang')?uni.getStorageSync('think-lang'):'zh_cn',
  messages
}
// 多语言
import VueI18n from 'vue-i18n'
Vue.use(VueI18n)
const i18n = new VueI18n(i18nConfig)
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
  i18n,
  ...App
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
export function createApp() {
  const app = createSSRApp(App)
  return {
    app
  }
}
// #endif
