<template>
  <div class="create-post">
    <h2>写文章</h2>
    <el-form :model="form" label-width="80px">
      <el-form-item label="文章标题">
        <el-input v-model="form.title" placeholder="请输入标题" />
      </el-form-item>
      <el-form-item label="文章内容">
        <el-input v-model="form.content" type="textarea" :rows="8" placeholder="请输入正文内容..." />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="submitPost" :loading="loading">发布文章</el-button>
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
const form = ref({ title: '', content: '' })
const loading = ref(false)

const submitPost = async () => {
  const token = localStorage.getItem('blog_token')
  if (!token) {
    ElMessage.warning('请先登录！')
    router.push('/login')
    return
  }

  if (!form.value.title || !form.value.content) {
    ElMessage.warning('标题和内容不能为空！')
    return
  }

  loading.value = true
  try {
    await axios.post('http://localhost:3000/api/posts', form.value, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
    ElMessage.success('发布成功！')
    form.value = { title: '', content: '' }
  } catch (err) {
    if (err.response?.status === 400 || err.response?.status === 401) {
      ElMessage.error('登录已过期，请重新登录')
      localStorage.removeItem('blog_token')
      router.push('/login')
    } else {
      ElMessage.error(err.response?.data?.error || '发布失败')
    }
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.create-post { padding: 10px; }
h2 { margin-bottom: 20px; color: #333; }
</style>