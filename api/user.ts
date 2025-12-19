import request from '@/utils/request'
import type { User, PageResult, PageParams } from '@/types'

export const userApi = {
  // 分页查询
  getPage(params: PageParams & { userType?: number; status?: number }) {
    return request.get<PageResult<User>>('/users', params)
  },

  // 获取所有用户
  getAll() {
    return request.get<User[]>('/users/all')
  },

  // 获取用户详情
  getById(id: number) {
    return request.get<User>(`/users/${id}`)
  },

  // 创建用户
  create(data: Partial<User> & { password?: string }) {
    return request.post<User>('/users', data)
  },

  // 更新用户
  update(id: number, data: Partial<User>) {
    return request.put<User>(`/users/${id}`, data)
  },

  // 删除用户
  delete(id: number) {
    return request.delete(`/users/${id}`)
  },

  // 批量删除
  batchDelete(ids: number[]) {
    return request.delete('/users/batch', ids)
  },

  // 更新状态
  updateStatus(id: number, status: number) {
    return request.patch(`/users/${id}/status`, { status })
  },

  // 重置密码
  resetPassword(id: number, password?: string) {
    return request.post(`/users/${id}/reset-password`, { password })
  }
}
