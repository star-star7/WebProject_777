import request from '@/utils/request'
import type { Teacher, PageResult, PageParams } from '@/types'

export const teacherApi = {
  // 分页查询
  getPage(params: PageParams & { department?: string; status?: number }) {
    return request.get<PageResult<Teacher>>('/teachers', params)
  },

  // 获取所有教师
  getAll() {
    return request.get<Teacher[]>('/teachers/all')
  },

  // 获取教师详情
  getById(id: number) {
    return request.get<Teacher>(`/teachers/${id}`)
  },

  // 根据工号查询
  getByTeacherNo(teacherNo: string) {
    return request.get<Teacher>(`/teachers/no/${teacherNo}`)
  },

  // 搜索教师
  search(keyword: string) {
    return request.get<Teacher[]>('/teachers/search', { keyword })
  },

  // 创建教师
  create(data: Partial<Teacher> & { createAccount?: boolean }) {
    return request.post<Teacher>('/teachers', data)
  },

  // 更新教师
  update(id: number, data: Partial<Teacher>) {
    return request.put<Teacher>(`/teachers/${id}`, data)
  },

  // 删除教师
  delete(id: number) {
    return request.delete(`/teachers/${id}`)
  },

  // 批量删除
  batchDelete(ids: number[]) {
    return request.delete('/teachers/batch', ids)
  }
}
