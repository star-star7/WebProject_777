import request from '@/utils/request'
import type { Student, PageResult, PageParams } from '@/types'

export const studentApi = {
  // 分页查询
  getPage(params: PageParams & { classId?: number; status?: number }) {
    return request.get<PageResult<Student>>('/students', params)
  },

  // 获取所有学生
  getAll() {
    return request.get<Student[]>('/students/all')
  },

  // 根据班级获取学生
  getByClassId(classId: number) {
    return request.get<Student[]>(`/students/class/${classId}`)
  },

  // 获取学生详情
  getById(id: number) {
    return request.get<Student>(`/students/${id}`)
  },

  // 根据学号查询
  getByStudentNo(studentNo: string) {
    return request.get<Student>(`/students/no/${studentNo}`)
  },

  // 搜索学生
  search(keyword: string) {
    return request.get<Student[]>('/students/search', { keyword })
  },

  // 创建学生
  create(data: Partial<Student> & { createAccount?: boolean }) {
    return request.post<Student>('/students', data)
  },

  // 更新学生
  update(id: number, data: Partial<Student>) {
    return request.put<Student>(`/students/${id}`, data)
  },

  // 删除学生
  delete(id: number) {
    return request.delete(`/students/${id}`)
  },

  // 批量删除
  batchDelete(ids: number[]) {
    return request.delete('/students/batch', ids)
  }
}
