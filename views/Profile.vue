<template>
  <div class="profile-page">
    <el-row :gutter="20">
      <el-col :xs="24" :sm="24" :md="8" :lg="6">
        <el-card class="user-card">
          <div class="user-avatar">
            <el-avatar :size="100" :src="userInfo?.avatar || defaultAvatar">
              {{ userInfo?.realName?.charAt(0) || 'U' }}
            </el-avatar>
            <el-upload
              class="avatar-uploader"
              action="/api/files/upload/avatar"
              :show-file-list="false"
              :on-success="handleAvatarSuccess"
              :headers="uploadHeaders"
            >
              <el-button size="small" type="primary" class="mt-sm">更换头像</el-button>
            </el-upload>
          </div>
          <div class="user-info">
            <h2>{{ userInfo?.realName || userInfo?.username }}</h2>
            <el-tag :type="roleTagType">{{ userInfo?.roleName || '未知角色' }}</el-tag>
            <p class="email">{{ userInfo?.email || '未设置邮箱' }}</p>
          </div>
        </el-card>
      </el-col>

      <el-col :xs="24" :sm="24" :md="16" :lg="18">
        <el-card>
          <template #header>
            <span>基本信息</span>
          </template>
          <el-form ref="formRef" :model="form" :rules="rules" label-width="80px" :disabled="!isEditing">
            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="用户名">
                  <el-input v-model="form.username" disabled />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="姓名" prop="realName">
                  <el-input v-model="form.realName" placeholder="请输入姓名" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="邮箱" prop="email">
                  <el-input v-model="form.email" placeholder="请输入邮箱" />
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="手机号" prop="phone">
                  <el-input v-model="form.phone" placeholder="请输入手机号" />
                </el-form-item>
              </el-col>
            </el-row>
            <el-row :gutter="20">
              <el-col :span="12">
                <el-form-item label="性别">
                  <el-radio-group v-model="form.gender">
                    <el-radio :label="1">男</el-radio>
                    <el-radio :label="2">女</el-radio>
                  </el-radio-group>
                </el-form-item>
              </el-col>
              <el-col :span="12">
                <el-form-item label="用户类型">
                  <el-input :value="getUserTypeText(form.userType)" disabled />
                </el-form-item>
              </el-col>
            </el-row>
            <el-form-item>
              <el-button v-if="!isEditing" type="primary" @click="isEditing = true">
                <el-icon><Edit /></el-icon>编辑资料
              </el-button>
              <template v-else>
                <el-button type="primary" :loading="loading" @click="handleSave">保存</el-button>
                <el-button @click="handleCancel">取消</el-button>
              </template>
            </el-form-item>
          </el-form>
        </el-card>

        <el-card class="mt-md">
          <template #header>
            <span>修改密码</span>
          </template>
          <el-form ref="pwdFormRef" :model="pwdForm" :rules="pwdRules" label-width="100px" style="max-width: 500px">
            <el-form-item label="当前密码" prop="oldPassword">
              <el-input v-model="pwdForm.oldPassword" type="password" show-password placeholder="请输入当前密码" />
            </el-form-item>
            <el-form-item label="新密码" prop="newPassword">
              <el-input v-model="pwdForm.newPassword" type="password" show-password placeholder="请输入新密码" />
            </el-form-item>
            <el-form-item label="确认新密码" prop="confirmPassword">
              <el-input v-model="pwdForm.confirmPassword" type="password" show-password placeholder="请再次输入新密码" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" :loading="pwdLoading" @click="handleChangePassword">修改密码</el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import { useUserStore } from '@/store/user'
import { userApi } from '@/api/user'
import { authApi } from '@/api/auth'
import { useRouter } from 'vue-router'

const router = useRouter()
const userStore = useUserStore()
const userInfo = computed(() => userStore.userInfo)
const defaultAvatar = 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'

const isEditing = ref(false)
const loading = ref(false)
const pwdLoading = ref(false)
const formRef = ref<FormInstance>()
const pwdFormRef = ref<FormInstance>()

const form = reactive({
  username: '',
  realName: '',
  email: '',
  phone: '',
  gender: 1,
  userType: 3
})

const pwdForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const rules: FormRules = {
  realName: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  email: [{ type: 'email', message: '邮箱格式不正确', trigger: 'blur' }]
}

const pwdRules: FormRules = {
  oldPassword: [{ required: true, message: '请输入当前密码', trigger: 'blur' }],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度为6-20个字符', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认新密码', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value !== pwdForm.newPassword) {
          callback(new Error('两次密码输入不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ]
}

const roleTagType = computed(() => {
  const map: Record<string, string> = {
    'ADMIN': 'danger',
    'TEACHER': 'warning',
    'STUDENT': 'info'
  }
  return map[userInfo.value?.roleCode || ''] || 'info'
})

const uploadHeaders = computed(() => ({
  Authorization: `Bearer ${userStore.token}`
}))

const getUserTypeText = (type: number) => {
  const map: Record<number, string> = { 1: '管理员', 2: '教师', 3: '学生' }
  return map[type] || '未知'
}

const loadUserInfo = () => {
  if (userInfo.value) {
    Object.assign(form, {
      username: userInfo.value.username,
      realName: userInfo.value.realName,
      email: userInfo.value.email,
      phone: '',
      gender: 1,
      userType: userInfo.value.userType
    })
  }
}

const handleSave = async () => {
  const valid = await formRef.value?.validate()
  if (!valid) return
  
  loading.value = true
  try {
    await userApi.update(userInfo.value!.userId, form)
    userStore.updateUserInfo({ realName: form.realName, email: form.email })
    ElMessage.success('保存成功')
    isEditing.value = false
  } finally {
    loading.value = false
  }
}

const handleCancel = () => {
  isEditing.value = false
  loadUserInfo()
}

const handleChangePassword = async () => {
  const valid = await pwdFormRef.value?.validate()
  if (!valid) return
  
  pwdLoading.value = true
  try {
    await authApi.changePassword(pwdForm)
    ElMessage.success('密码修改成功，请重新登录')
    userStore.logout()
    router.push('/login')
  } finally {
    pwdLoading.value = false
  }
}

const handleAvatarSuccess = (response: any) => {
  if (response.code === 200) {
    userStore.updateUserInfo({ avatar: response.data.url })
    ElMessage.success('头像更新成功')
  }
}

onMounted(() => loadUserInfo())
</script>

<style lang="scss" scoped>
.profile-page {
  .user-card {
    text-align: center;
    
    .user-avatar {
      padding: 20px 0;
    }
    
    .user-info {
      h2 {
        margin: 12px 0 8px;
        color: #303133;
      }
      
      .email {
        color: #909399;
        font-size: 13px;
        margin-top: 12px;
      }
    }
  }
}
</style>
