import request from '@/utils/request'
import type { LoginResult, UserInfo } from '@/types'

export const authApi = {
  // 登录
  login(data: { username: string; password: string }) {
    return request.post<LoginResult>('/auth/login', data)
  },

  // 注册
  register(data: {
    username: string
    password: string
    confirmPassword: string
    email: string
    realName?: string
    phone?: string
    userType?: number
  }) {
    return request.post('/auth/register', data)
  },

  // 修改密码
  changePassword(data: {
    oldPassword: string
    newPassword: string
    confirmPassword: string
  }) {
    return request.post('/auth/change-password', data)
  },

  // 忘记密码
  forgotPassword(email: string) {
    return request.post('/auth/forgot-password', { email })
  },

  // 重置密码
  resetPassword(data: {
    email: string
    verifyCode: string
    newPassword: string
    confirmPassword: string
  }) {
    return request.post('/auth/reset-password', data)
  },

  // 获取当前用户信息
  getCurrentUser() {
    return request.get<UserInfo>('/auth/me')
  },

  // 退出登录
  logout() {
    return request.post('/auth/logout')
  }
}
