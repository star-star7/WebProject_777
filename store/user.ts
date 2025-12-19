import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { UserInfo, MenuItem } from '@/types'
import { authApi } from '@/api/auth'
import { menuApi } from '@/api/menu'

export const useUserStore = defineStore('user', () => {
  // 状态
  const token = ref<string>('')
  const userInfo = ref<UserInfo | null>(null)
  const menus = ref<MenuItem[]>([])

  // 计算属性
  const isLoggedIn = computed(() => !!token.value)
  const isAdmin = computed(() => userInfo.value?.roleCode === 'ADMIN')
  const isTeacher = computed(() => userInfo.value?.roleCode === 'TEACHER')
  const isStudent = computed(() => userInfo.value?.roleCode === 'STUDENT')

  // 登录
  const login = async (username: string, password: string) => {
    const res = await authApi.login({ username, password })
    token.value = res.data.accessToken
    userInfo.value = res.data.userInfo
    // 获取菜单
    await fetchMenus()
    return res
  }

  // 获取用户信息
  const fetchUserInfo = async () => {
    const res = await authApi.getCurrentUser()
    userInfo.value = res.data
    return res
  }

  // 获取菜单
  const fetchMenus = async () => {
    const res = await menuApi.getCurrentUserMenus()
    menus.value = res.data
    return res
  }

  // 退出登录
  const logout = () => {
    token.value = ''
    userInfo.value = null
    menus.value = []
  }

  // 更新用户信息
  const updateUserInfo = (info: Partial<UserInfo>) => {
    if (userInfo.value) {
      userInfo.value = { ...userInfo.value, ...info }
    }
  }

  return {
    token,
    userInfo,
    menus,
    isLoggedIn,
    isAdmin,
    isTeacher,
    isStudent,
    login,
    fetchUserInfo,
    fetchMenus,
    logout,
    updateUserInfo
  }
}, {
  persist: {
    key: 'student-system-user',
    paths: ['token', 'userInfo']
  }
})
