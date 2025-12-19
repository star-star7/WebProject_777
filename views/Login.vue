<template>
  <div class="login-container">
    <div class="login-bg">
      <div class="login-box">
        <div class="login-header">
          <img src="/logo.png" alt="Logo" class="header-logo" />
          <h1>学生信息管理系统</h1>
          <p>Web技术课程设计</p>
        </div>
        
        <el-form
          ref="formRef"
          :model="form"
          :rules="rules"
          class="login-form"
          size="large"
        >
          <el-form-item prop="username">
            <el-input
              v-model="form.username"
              placeholder="请输入用户名"
              prefix-icon="User"
              clearable
            />
          </el-form-item>
          
          <el-form-item prop="password">
            <el-input
              v-model="form.password"
              type="password"
              placeholder="请输入密码"
              prefix-icon="Lock"
              show-password
              @keyup.enter="handleLogin"
            />
          </el-form-item>
          
          <el-form-item>
            <div class="login-options">
              <el-checkbox v-model="form.rememberMe">记住我</el-checkbox>
              <el-link type="danger" @click="router.push('/register')">
                没有账号？立即注册
              </el-link>
            </div>
          </el-form-item>
          
          <el-form-item>
            <el-button
              type="danger"
              class="login-btn"
              :loading="loading"
              @click="handleLogin"
            >
              {{ loading ? '登录中...' : '登 录' }}
            </el-button>
          </el-form-item>
        </el-form>
        
        <div class="demo-accounts">
          <p>演示账号：</p>
          <div class="account-tags">
            <el-tag 
              v-for="acc in demoAccounts" 
              :key="acc.username"
              :type="acc.type"
              class="account-tag"
              @click="fillAccount(acc)"
            >
              {{ acc.label }}: {{ acc.username }} / {{ acc.password }}
            </el-tag>
          </div>
        </div>
      </div>
    </div>
    
    <div class="login-footer">
      © 2024 Web技术课程设计 - 学生信息管理系统
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { useUserStore } from '@/store/user'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const formRef = ref<FormInstance>()
const loading = ref(false)

const form = reactive({
  username: '',
  password: '',
  rememberMe: false
})

const rules: FormRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' }
  ]
}

const demoAccounts = [
  { label: '管理员', username: 'admin', password: '123456', type: 'danger' as const },
  { label: '教师', username: 'teacher', password: '123456', type: 'warning' as const },
  { label: '学生', username: 'student', password: '123456', type: 'info' as const }
]

const fillAccount = (acc: typeof demoAccounts[0]) => {
  form.username = acc.username
  form.password = acc.password
}

const handleLogin = async () => {
  const valid = await formRef.value?.validate()
  if (!valid) return

  loading.value = true
  try {
    await userStore.login(form.username, form.password)
    ElMessage.success('登录成功')
    
    // 跳转到之前的页面或首页
    const redirect = route.query.redirect as string
    router.push(redirect || '/')
  } catch (error) {
    // 错误已在拦截器中处理
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-image: url('/login-bg.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;

  // 添加遮罩层以提高文字可读性
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(198, 40, 40, 0.7) 0%, rgba(139, 0, 0, 0.8) 100%);
    z-index: 0;
  }
}

.login-bg {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  position: relative;
  z-index: 1;
}

.login-box {
  width: 100%;
  max-width: 440px;
  background: #fff;
  border-radius: 16px;
  padding: 48px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
  border: 3px solid #c62828;
  position: relative;
  animation: slideIn 0.5s ease-out;

  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateY(-30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
}

.login-header {
  text-align: center;
  margin-bottom: 36px;
  
  .header-logo {
    width: 80px;
    height: 80px;
    object-fit: contain;
    margin-bottom: 16px;
    filter: drop-shadow(0 4px 8px rgba(198, 40, 40, 0.3));
  }

  h1 {
    font-size: 28px;
    color: #c62828;
    margin: 16px 0 8px;
    font-weight: 700;
    letter-spacing: 1px;
  }
  
  p {
    color: #909399;
    font-size: 14px;
    font-weight: 500;
  }
}

.login-form {
  :deep(.el-input__wrapper) {
    border: 1px solid #e4e7ed;
    transition: all 0.3s;

    &:hover {
      border-color: #c62828;
    }

    &.is-focus {
      border-color: #c62828;
      box-shadow: 0 0 0 2px rgba(198, 40, 40, 0.1);
    }
  }

  .login-options {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;

    :deep(.el-checkbox__input.is-checked .el-checkbox__inner) {
      background-color: #c62828;
      border-color: #c62828;
    }

    :deep(.el-checkbox__input.is-checked + .el-checkbox__label) {
      color: #c62828;
    }
  }
  
  .login-btn {
    width: 100%;
    height: 48px;
    font-size: 16px;
    font-weight: 600;
    letter-spacing: 2px;
    background-color: #c62828;
    border-color: #c62828;
    transition: all 0.3s;

    &:hover {
      background-color: #d32f2f;
      border-color: #d32f2f;
      transform: translateY(-2px);
      box-shadow: 0 8px 16px rgba(198, 40, 40, 0.3);
    }

    &:active {
      transform: translateY(0);
    }
  }
}

.demo-accounts {
  margin-top: 28px;
  padding-top: 24px;
  border-top: 2px dashed #e4e7ed;
  
  p {
    color: #606266;
    font-size: 13px;
    margin-bottom: 14px;
    font-weight: 500;
  }
  
  .account-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  
  .account-tag {
    cursor: pointer;
    transition: all 0.3s;
    font-size: 12px;
    padding: 8px 14px;
    border-radius: 6px;
    font-weight: 500;
    
    &:hover {
      transform: scale(1.05) translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    &:active {
      transform: scale(0.98);
    }
  }
}

.login-footer {
  text-align: center;
  padding: 24px 20px;
  color: rgba(255, 255, 255, 0.95);
  font-size: 13px;
  font-weight: 500;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  position: relative;
  z-index: 1;
}

// 响应式设计
@media (max-width: 480px) {
  .login-box {
    padding: 32px 24px;
  }

  .login-header {
    .header-logo {
      width: 60px;
      height: 60px;
    }

    h1 {
      font-size: 24px;
    }
  }
}
</style>
