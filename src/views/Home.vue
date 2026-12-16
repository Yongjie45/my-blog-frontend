<template>
  <div class="home">
    <h2>最新文章</h2>
    
    <!-- 如果文章为空，显示提示 -->
    <el-empty v-if="posts.length === 0" description="还没有文章，快去写一篇吧！" />

    <!-- 遍历渲染文章卡片 -->
    <el-card 
      v-for="post in posts" 
      :key="post._id" 
      class="post-card"
      shadow="hover"
      @click="goDetail(post._id)"
    >
      <template #header>
        <div class="card-header">
          <span class="title">{{ post.title }}</span>
          <span class="time">{{ new Date(post.createdAt).toLocaleString() }}</span>
        </div>
      </template>
      <p class="content">{{ post.content }}</p>
      <div class="author">作者：{{ post.author }}</div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'

const router = useRouter()
const posts = ref([])

// 获取文章列表
const fetchPosts = async () => {
  try {
    const res = await axios.get('http://localhost:3000/api/posts')
    posts.value = res.data
  } catch (err) {
    console.error(err)
    ElMessage.error('获取文章列表失败')
  }
}

const goDetail = (id) => {
  router.push(`/post/${id}`)
}

// 页面加载时立刻请求数据
onMounted(() => {
  fetchPosts()
})
</script>

<style scoped>
.home {
  padding: 10px;
}
h2 {
  margin-bottom: 20px;
  color: #333;
  border-left: 4px solid #409eff;
  padding-left: 10px;
}
.post-card {
  margin-bottom: 20px;
  cursor: pointer;
}
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.title {
  font-size: 18px;
  font-weight: bold;
  color: #333;
}
.time {
  font-size: 13px;
  color: #999;
}
.content {
  color: #666;
  line-height: 1.6;
  margin-bottom: 15px;
}
.author {
  text-align: right;
  font-size: 14px;
  color: #409eff;
}
</style>