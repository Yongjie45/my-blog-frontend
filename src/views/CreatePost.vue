<template>
  <div class="create-post">
    <h2>写文章</h2>
    
    <!-- 表单区域 -->
    <el-form :model="form" label-width="80px">
      <el-form-item label="文章标题">
        <el-input v-model="form.title" placeholder="请输入标题" />
      </el-form-item>
      
      <el-form-item label="文章内容">
        <el-input 
          v-model="form.content" 
          type="textarea" 
          :rows="8"
          placeholder="请输入正文内容..." 
        />
      </el-form-item>
      
      <el-form-item>
        <el-button type="primary" @click="submitPost" :loading="loading">
          发布文章
        </el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { ElMessage } from 'element-plus'

// 表单数据
const form = ref({
  title: '',
  content: ''
})
const loading = ref(false)

// 提交函数
const submitPost = async () => {
  if (!form.value.title || !form.value.content) {
    ElMessage.warning('标题和内容不能为空！')
    return
  }

  loading.value = true
  try {
    // 1. 为了测试方便，我们先偷偷调用登录接口拿一张门票
    // （等以后咱们做了登录页，这段逻辑就会移到登录页去）
    const loginRes = await axios.post('http://localhost:3000/api/auth/login', {
      username: 'admin',
      password: '123456'
    })
    const token = loginRes.data.token

    // 2. 拿着门票，发送文章数据
    const res = await axios.post('http://localhost:3000/api/posts', form.value, {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    })

    // 3. 成功提示并清空表单
    ElMessage.success('发布成功！')
    form.value = { title: '', content: '' }
    
  } catch (err) {
    console.error(err)
    ElMessage.error(err.response?.data?.error || '发布失败，请检查后端是否启动')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.create-post {
  padding: 10px;
}
h2 {
  margin-bottom: 20px;
  color: #333;
}
</style>