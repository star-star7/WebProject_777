import request from '@/utils/request'
import type { Course, PageResult, PageParams } from '@/types'

export const courseApi = {
  // 分页查询
  getPage(params: PageParams & { courseType?: number; teacherId?: number; semester?: string }) {
    return request.get<PageResult<Course>>('/courses', params)
  },

  // 获取所有课程
  getAll() {
    return request.get<Course[]>('/courses/all')
  },

  // 获取可选课程
  getAvailable() {
    return request.get<Course[]>('/courses/available')
  },

  // 根据教师获取课程
  getByTeacherId(teacherId: number) {
    return request.get<Course[]>(`/courses/teacher/${teacherId}`)
  },

  // 获取课程详情
  getById(id: number) {
    return request.get<Course>(`/courses/${id}`)
  },

  // 根据编号查询
  getByCourseCode(courseCode: string) {
    return request.get<Course>(`/courses/code/${courseCode}`)
  },

  // 搜索课程
  search(keyword: string) {
    return request.get<Course[]>('/courses/search', { keyword })
  },

  // 创建课程
  create(data: Partial<Course>) {
    return request.post<Course>('/courses', data)
  },

  // 更新课程
  update(id: number, data: Partial<Course>) {
    return request.put<Course>(`/courses/${id}`, data)
  },

  // 删除课程
  delete(id: number) {
    return request.delete(`/courses/${id}`)
  },

  // 批量删除
  batchDelete(ids: number[]) {
    return request.delete('/courses/batch', ids)
  }
}
