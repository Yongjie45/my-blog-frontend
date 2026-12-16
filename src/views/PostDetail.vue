<template>
  <div class="post-detail">
    <el-button @click="$router.push('/')" style="margin-bottom: 15px;">← 返回首页</el-button>

    <div v-if="loading" style="text-align:center;">加载中...</div>

    <template v-else-if="post">
      <h1>{{ post.title }}</h1>
      <div class="meta">
        作者：{{ post.author }} ｜ {{ new Date(post.createdAt).toLocaleString() }}
      </div>

      <div class="content">{{ post.content }}</div>

      <div class="actions" v-if="isLoggedIn">
        <el-button type="danger" @click="handleDelete">删除这篇文章</el-button>
      </div>
    </template>

    <el-empty v-else description="文章不存在或已被删除" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'
import { ElMessage, ElMessageBox } from 'element-plus'

const route = useRoute()
const router = useRouter()

const post = ref(null)
const loading = ref(true)
const isLoggedIn = computed(() => !!localStorage.getItem('blog_token'))

const fetchDetail = async () => {
  loading.value = true
  try {
    const res = await axios.get(`http://localhost:3000/api/posts/${route.params.id}`)
    post.value = res.data
  } catch (err) {
    post.value = null
  } finally {
    loading.value = false
  }
}

const handleDelete = async () => {
  try {
    await ElMessageBox.confirm('确定要删除这篇文章吗？删除后不可恢复。', '提示', {
      type: 'warning'
    })

    const token = localStorage.getItem('blog_token')
    await axios.delete(`http://localhost:3000/api/posts/${route.params.id}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })

    ElMessage.success('删除成功')
    router.push('/')
  } catch (err) {
    if (err !== 'cancel') {
      ElMessage.error(err.response?.data?.error || '删除失败')
    }
  }
}

onMounted(fetchDetail)
</script>

<style scoped>
.post-detail { padding: 10px; }
h1 { margin-bottom: 10px; color: #222; }
.meta { font-size: 14px; color: #999; margin-bottom: 25px; border-bottom: 1px solid #eee; padding-bottom: 15px; }
.content { white-space: pre-wrap; line-height: 1.8; color: #444; font-size: 16px; margin-bottom: 30px; }
.actions { border-top: 1px solid #eee; padding-top: 20px; }
</style>