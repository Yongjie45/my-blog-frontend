
---

### 📦 2. 前端仓库：`my-blog-frontend` 的 README

打开 `my-blog-frontend` 目录下的 `README.md`，全部替换为：

```markdown
# 🎨 个人博客系统 - 前端 (Frontend)

这是一个基于 Vue 3 和 Vite 构建的现代博客前端应用。采用前后端分离架构，配合 Element Plus 组件库，为用户提供流畅的阅读与创作体验。

## 🚀 技术栈
- **核心框架**：Vue 3 (Composition API)
- **构建工具**：Vite
- **路由管理**：Vue Router 4 (实现首页与写文章页面的无刷新跳转)
- **UI 组件库**：Element Plus (提供表单、卡片、消息提示等企业级组件)
- **网络请求**：Axios (处理 API 请求与 JWT Token 携带)

## ✨ 项目结构
- `src/views/Home.vue`：首页，负责请求并渲染文章列表。
- `src/views/CreatePost.vue`：写文章页，包含富文本表单与发布逻辑。
- `src/router/index.js`：路由配置文件，管理页面导航。
- `src/App.vue`：全局主布局，包含顶部导航栏与 `<router-view>` 渲染出口。

## 🛠️ 本地运行指南

> 注意：请确保对应的后端 API 服务（端口 3000）已在本地启动。

1. **克隆仓库并安装依赖**：
   ```bash
   git clone <git@github.com:Yongjie45/my-blog-frontend.git>
   cd my-blog-frontend
   npm install

🔗 相关仓库
后端 API 仓库：点击前往(git@github.com:Yongjie45/my-blog-backend.git)