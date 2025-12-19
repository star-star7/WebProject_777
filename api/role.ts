import request from '@/utils/request'
import type { Role, PageResult, PageParams } from '@/types'

export const roleApi = {
  // 分页查询
  getPage(params: PageParams) {
    return request.get<PageResult<Role>>('/roles', params)
  },

  // 获取所有角色
  getAll() {
    return request.get<Role[]>('/roles/all')
  },

  // 获取角色详情
  getById(id: number) {
    return request.get<Role>(`/roles/${id}`)
  },

  // 获取角色菜单ID
  getRoleMenuIds(id: number) {
    return request.get<number[]>(`/roles/${id}/menus`)
  },

  // 创建角色
  create(data: Partial<Role> & { menuIds?: number[] }) {
    return request.post<Role>('/roles', data)
  },

  // 更新角色
  update(id: number, data: Partial<Role> & { menuIds?: number[] }) {
    return request.put<Role>(`/roles/${id}`, data)
  },

  // 删除角色
  delete(id: number) {
    return request.delete(`/roles/${id}`)
  }
}
