import request from '@/utils/request'
import type { Score, PageResult, PageParams } from '@/types'

export const scoreApi = {
  // 分页查询
  getPage(params: PageParams & { studentId?: number; courseId?: number; semester?: string }) {
    return request.get<PageResult<Score>>('/scores', params)
  },

  // 根据学生获取成绩
  getByStudentId(studentId: number) {
    return request.get<Score[]>(`/scores/student/${studentId}`)
  },

  // 根据课程获取成绩
  getByCourseId(courseId: number) {
    return request.get<Score[]>(`/scores/course/${courseId}`)
  },

  // 获取成绩详情
  getById(id: number) {
    return request.get<Score>(`/scores/${id}`)
  },

  // 选课
  selectCourse(studentId: number, courseId: number) {
    return request.post<Score>('/scores/select', { studentId, courseId })
  },

  // 退选
  dropCourse(studentId: number, courseId: number) {
    return request.post('/scores/drop', { studentId, courseId })
  },

  // 录入成绩
  inputScore(id: number, data: {
    usualScore?: number
    midtermScore?: number
    finalScore?: number
    remark?: string
  }) {
    return request.post<Score>(`/scores/${id}/input`, data)
  },

  // 批量录入成绩
  batchInputScore(data: Array<{
    id: number
    usualScore?: number
    midtermScore?: number
    finalScore?: number
    remark?: string
  }>) {
    return request.post('/scores/batch-input', data)
  },

  // 确认成绩
  confirmScore(id: number) {
    return request.post<Score>(`/scores/${id}/confirm`)
  },

  // 删除成绩
  delete(id: number) {
    return request.delete(`/scores/${id}`)
  },

  // 获取学生平均分
  getStudentAverage(studentId: number) {
    return request.get<number>(`/scores/student/${studentId}/average`)
  },

  // 获取学生GPA
  getStudentGpa(studentId: number) {
    return request.get<number>(`/scores/student/${studentId}/gpa`)
  },

  // 获取课程平均分
  getCourseAverage(courseId: number) {
    return request.get<number>(`/scores/course/${courseId}/average`)
  }
}
