import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import CreatePost from '../views/CreatePost.vue'
import Login from '../views/Login.vue'
import PostDetail from '../views/PostDetail.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'Home', component: Home },
    { path: '/create', name: 'CreatePost', component: CreatePost },
    { path: '/login', name: 'Login', component: Login },
    { path: '/post/:id', name: 'PostDetail', component: PostDetail }
  ]
})

export default router