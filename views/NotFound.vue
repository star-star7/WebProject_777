<template>
  <div class="not-found">
    <div class="content">
      <div class="code">404</div>
      <div class="message">抱歉，您访问的页面不存在</div>
      <p class="description">请检查您输入的网址是否正确，或者点击下方按钮返回首页</p>
      <div class="actions">
        <el-button type="primary" @click="goHome">
          <el-icon><House /></el-icon>返回首页
        </el-button>
        <el-button @click="goBack">
          <el-icon><Back /></el-icon>返回上页
        </el-button>
      </div>
    </div>
    <div class="illustration">
      <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
        <rect fill="#f5f7fa" width="400" height="300"/>
        <circle cx="200" cy="120" r="60" fill="#e4e7ed"/>
        <text x="200" y="135" text-anchor="middle" fill="#909399" font-size="48" font-weight="bold">?</text>
        <rect x="120" y="200" width="160" height="20" rx="10" fill="#dcdfe6"/>
        <rect x="140" y="230" width="120" height="12" rx="6" fill="#e4e7ed"/>
        <rect x="160" y="250" width="80" height="12" rx="6" fill="#ebeef5"/>
      </svg>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goHome = () => {
  router.push('/')
}

const goBack = () => {
  router.go(-1)
}
</script>

<style lang="scss" scoped>
.not-found {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40px;

  .content {
    text-align: center;
    color: #fff;
    margin-bottom: 40px;

    .code {
      font-size: 120px;
      font-weight: bold;
      line-height: 1;
      text-shadow: 4px 4px 0 rgba(0, 0, 0, 0.1);
    }

    .message {
      font-size: 24px;
      margin: 20px 0 10px;
    }

    .description {
      color: rgba(255, 255, 255, 0.8);
      margin-bottom: 30px;
    }

    .actions {
      display: flex;
      justify-content: center;
      gap: 16px;

      .el-button {
        padding: 12px 24px;
      }
    }
  }

  .illustration {
    width: 300px;
    max-width: 100%;
    opacity: 0.8;
    
    svg {
      width: 100%;
      border-radius: 12px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    }
  }
}
</style>
