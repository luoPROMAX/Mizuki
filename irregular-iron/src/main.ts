import { createApp } from 'vue';
import App from './App.vue';
import { createI18n } from 'vue-i18n';
import { createMarkdown } from './plugins/markdown';
import messages from './i18n/en.json'; // 默认语言为英文

const i18n = createI18n({
  locale: 'en',
  messages: {
    en: messages,
    'zh-cn': require('./i18n/zh-cn.json')
  }
});

const app = createApp(App);

app.use(i18n);
app.use(createMarkdown());

app.mount('#app');