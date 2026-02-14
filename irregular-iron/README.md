# irregular-iron

## 项目简介
irregular-iron 是一个基于 Vue.js 的博客项目，支持国际化（i18n）和 Markdown 内容展示。该项目旨在提供一个简洁、易用的博客平台，用户可以方便地创建和管理博客文章。

## 特性
- **国际化支持**：支持多语言切换，当前支持英文和中文。
- **Markdown 渲染**：使用 Markdown 格式编写文章，自动转换为 HTML。
- **可关闭页面**：用户可以关闭当前页面，提升用户体验。
- **响应式设计**：适配各种设备，提供良好的浏览体验。

## 项目结构
```
irregular-iron
├── src
│   ├── main.ts               # 应用程序入口点
│   ├── App.vue               # 主应用组件
│   ├── components            # 组件目录
│   │   ├── Layout.vue        # 整体布局组件
│   │   ├── MarkdownRenderer.vue # Markdown 渲染组件
│   │   └── CloseablePage.vue # 可关闭页面组件
│   ├── pages                 # 页面目录
│   │   ├── Home.md           # 首页 Markdown 内容
│   │   ├── About.md          # 关于页面 Markdown 内容
│   │   └── 404.md            # 404 错误页面 Markdown 内容
│   ├── content               # 内容目录
│   │   ├── en                # 英文内容
│   │   │   └── posts
│   │   │       └── example-post.md # 示例博客文章
│   │   └── zh-cn             # 中文内容
│   │       └── posts
│   │           └── example-post.md # 示例博客文章
│   ├── i18n                  # 国际化配置
│   │   ├── en.json           # 英文配置
│   │   └── zh-cn.json        # 中文配置
│   └── plugins               # 插件目录
│       ├── markdown.ts       # Markdown 渲染插件配置
│       └── i18n.ts           # 国际化插件配置
├── public                    # 静态资源目录
├── config                    # 配置文件目录
│   └── site.config.ts        # 网站配置选项
├── package.json              # npm 配置文件
├── tsconfig.json             # TypeScript 配置文件
├── vite.config.ts            # Vite 配置文件
└── README.md                 # 项目文档
```

## 安装与使用
1. 克隆项目：
   ```
   git clone <repository-url>
   ```
2. 进入项目目录：
   ```
   cd irregular-iron
   ```
3. 安装依赖：
   ```
   npm install
   ```
4. 启动开发服务器：
   ```
   npm run dev
   ```

## 贡献
欢迎任何形式的贡献！请提交问题或拉取请求。

## 许可证
该项目遵循 MIT 许可证。