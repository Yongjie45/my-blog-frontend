<template>
  <div class="app-container">
    <header class="navbar">
      <div class="logo">📝 我的个人博客</div>
      <nav>
        <router-link to="/">首页</router-link>
        <router-link to="/create">写文章</router-link>
        <router-link to="/login" v-if="!isLoggedIn">登录</router-link>
        <a href="#" v-else @click.prevent="logout">退出 ({{ username }})</a>
      </nav>
    </header>
    <main class="content">
      <router-view></router-view>
    </main>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const route = useRoute()
const router = useRouter()
const isLoggedIn = ref(false)
const username = ref('')

// 检查本地是否有通行证
const checkLogin = () => {
  const token = localStorage.getItem('blog_token')
  isLoggedIn.value = !!token
  username.value = localStorage.getItem('blog_user') || ''
}

// 每次路由变化时刷新登录状态
watch(() => route.path, checkLogin, { immediate: true })

const logout = () => {
  localStorage.removeItem('blog_token')
  localStorage.removeItem('blog_user')
  ElMessage.success('已退出登录')
  checkLogin()
  router.push('/')
}
</script>

<style>
body { margin: 0; font-family: sans-serif; background: #f5f5f5; }
.navbar {
  display: flex; justify-content: space-between; align-items: center;
  padding: 15px 50px; background: #fff; box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}
.logo { font-size: 20px; font-weight: bold; color: #333; }
nav a { margin-left: 20px; text-decoration: none; color: #666; font-weight: bold; cursor: pointer; }
nav a:hover { color: #409eff; }
.content { max-width: 800px; margin: 40px auto; padding: 20px; background: #fff; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
</style>