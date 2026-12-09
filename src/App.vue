<template>
  <div class="app-container">
    <!-- 顶部导航栏 -->
    <header class="navbar">
      <div class="logo">📝 我的个人博客</div>
      <nav>
        <!-- router-link 相当于 <a> 标签，但不会刷新页面 -->
        <router-link to="/">首页</router-link>
        <router-link to="/create">写文章</router-link>
      </nav>
    </header>

    <!-- 核心：路由出口。你点导航，对应的页面就会在这里渲染出来 -->
    <main class="content">
      <router-view></router-view>
    </main>
  </div>
</template>


<style>
/* 基础导航栏样式，先简单搞一下，后续再美化 */
body { margin: 0; font-family: sans-serif; background: #f5f5f5; }
.navbar {
  display: flex; justify-content: space-between; align-items: center;
  padding: 15px 50px; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}
.logo { font-size: 20px; font-weight: bold; color: #333; }
nav a { margin-left: 20px; text-decoration: none; color: #666; font-weight: bold; }
nav a:hover { color: #409eff; }
.content { max-width: 800px; margin: 40px auto; padding: 20px; background: #fff; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
</style>
