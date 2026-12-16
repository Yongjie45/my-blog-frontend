<template>
  <div class="login-page">
    <h2>博主登录</h2>
    <el-form :model="form" label-width="70px">
      <el-form-item label="用户名">
        <el-input v-model="form.username" placeholder="admin" />
      </el-form-item>
      <el-form-item label="密码">
        <el-input v-model="form.password" type="password" show-password placeholder="123456" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="handleLogin" :loading="loading">登录</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'

const router = useRouter()
const form = ref({ username: '', password: '' })
const loading = ref(false)

const handleLogin = async () => {
  if (!form.value.username || !form.value.password) {
    ElMessage.warning('请输入用户名和密码')
    return
  }
  loading.value = true
  try {
    const res = await axios.post('http://localhost:3000/api/auth/login', form.value)
    // 把后端发的通行证存进浏览器本地，刷新也不丢
    localStorage.setItem('blog_token', res.data.token)
    localStorage.setItem('blog_user', form.value.username)
    ElMessage.success('登录成功！')
    router.push('/create') // 登录成功直接去写文章
  } catch (err) {
    ElMessage.error(err.response?.data?.error || '登录失败')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-page { max-width: 400px; margin: 40px auto; }
h2 { text-align: center; margin-bottom: 20px; }
</style>