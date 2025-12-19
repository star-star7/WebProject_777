import request from '@/utils/request'
import type { MenuItem } from '@/types'

export const menuApi = {
  // 获取当前用户菜单
  getCurrentUserMenus() {
    return request.get<MenuItem[]>('/menus/current')
  },

  // 获取菜单树
  getMenuTree() {
    return request.get<MenuItem[]>('/menus/tree')
  },

  // 获取所有菜单
  getAllMenus() {
    return request.get<MenuItem[]>('/menus/all')
  },

  // 获取菜单详情
  getMenuById(id: number) {
    return request.get<MenuItem>(`/menus/${id}`)
  },

  // 创建菜单
  createMenu(data: Partial<MenuItem>) {
    return request.post<MenuItem>('/menus', data)
  },

  // 更新菜单
  updateMenu(id: number, data: Partial<MenuItem>) {
    return request.put<MenuItem>(`/menus/${id}`, data)
  },

  // 删除菜单
  deleteMenu(id: number) {
    return request.delete(`/menus/${id}`)
  }
}
