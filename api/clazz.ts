import request from '@/utils/request'
import type { Clazz, PageResult, PageParams } from '@/types'

export const clazzApi = {
  // 分页查询
  getPage(params: PageParams & { grade?: string; department?: string }) {
    return request.get<PageResult<Clazz>>('/classes', params)
  },

  // 获取所有班级
  getAll() {
    return request.get<Clazz[]>('/classes/all')
  },

  // 获取班级详情
  getById(id: number) {
    return request.get<Clazz>(`/classes/${id}`)
  },

  // 根据编号查询
  getByClassCode(classCode: string) {
    return request.get<Clazz>(`/classes/code/${classCode}`)
  },

  // 根据年级获取班级
  getByGrade(grade: string) {
    return request.get<Clazz[]>(`/classes/grade/${grade}`)
  },

  // 创建班级
  create(data: Partial<Clazz>) {
    return request.post<Clazz>('/classes', data)
  },

  // 更新班级
  update(id: number, data: Partial<Clazz>) {
    return request.put<Clazz>(`/classes/${id}`, data)
  },

  // 删除班级
  delete(id: number) {
    return request.delete(`/classes/${id}`)
  },

  // 批量删除
  batchDelete(ids: number[]) {
    return request.delete('/classes/batch', ids)
  }
}
