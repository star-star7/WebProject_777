import request from '@/utils/request'
import type { DashboardStats, ChartData } from '@/types'

export const statisticsApi = {
  // 获取仪表盘数据
  getDashboard() {
    return request.get<DashboardStats>('/statistics/dashboard')
  },

  // 班级学生分布
  getStudentsByClass() {
    return request.get<ChartData[]>('/statistics/students/by-class')
  },

  // 性别分布
  getStudentsByGender() {
    return request.get<ChartData[]>('/statistics/students/by-gender')
  },

  // 课程类型分布
  getCoursesByType() {
    return request.get<ChartData[]>('/statistics/courses/by-type')
  },

  // 成绩分布
  getScoreDistribution(courseId: number) {
    return request.get<ChartData[]>(`/statistics/scores/distribution/${courseId}`)
  },

  // 教师院系分布
  getTeachersByDepartment() {
    return request.get<ChartData[]>('/statistics/teachers/by-department')
  },

  // 学生成绩统计
  getStudentScores(studentId: number) {
    return request.get<ChartData[]>(`/statistics/scores/student/${studentId}`)
  }
}
