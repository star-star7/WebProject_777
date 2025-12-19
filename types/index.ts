// API响应类型
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
  timestamp: number
}

// 分页响应类型
export interface PageResult<T = any> {
  records: T[]
  total: number
  pages: number
  current: number
  size: number
  hasNext: boolean
  hasPrevious: boolean
}

// 分页请求参数
export interface PageParams {
  page?: number
  size?: number
  keyword?: string
  [key: string]: any
}

// 用户信息
export interface UserInfo {
  userId: number
  username: string
  realName: string
  email: string
  avatar: string
  userType: number
  roleName: string
  roleCode: string
}

// 登录响应
export interface LoginResult {
  accessToken: string
  refreshToken: string
  tokenType: string
  expiresIn: number
  userInfo: UserInfo
}

// 菜单项
export interface MenuItem {
  id: number
  menuName: string
  parentId: number
  path: string
  component: string
  icon: string
  sortOrder: number
  menuType: number
  permission: string
  visible: boolean
  status: number
  children?: MenuItem[]
}

// 用户
export interface User {
  id: number
  username: string
  realName: string
  email: string
  phone: string
  avatar: string
  gender: number
  status: number
  userType: number
  roleId: number
  roleName: string
  lastLoginTime: string
  createdAt: string
}

// 角色
export interface Role {
  id: number
  roleName: string
  roleCode: string
  description: string
  status: number
  createdAt: string
}

// 学生
export interface Student {
  id: number
  studentNo: string
  name: string
  gender: number
  birthDate: string
  idCard: string
  phone: string
  email: string
  address: string
  nativePlace: string
  nation: string
  politicalStatus: string
  classId: number
  className: string
  enrollmentDate: string
  graduationDate: string
  avatar: string
  status: number
  remark: string
  userId: number
  createdAt: string
}

// 教师
export interface Teacher {
  id: number
  teacherNo: string
  name: string
  gender: number
  birthDate: string
  phone: string
  email: string
  department: string
  title: string
  education: string
  entryDate: string
  address: string
  avatar: string
  introduction: string
  status: number
  userId: number
  createdAt: string
}

// 班级
export interface Clazz {
  id: number
  className: string
  classCode: string
  grade: string
  major: string
  department: string
  headTeacherId: number
  headTeacherName: string
  studentCount: number
  description: string
  status: number
  createdAt: string
}

// 课程
export interface Course {
  id: number
  courseCode: string
  courseName: string
  credit: number
  hours: number
  courseType: number
  teacherId: number
  teacherName: string
  department: string
  semester: string
  maxStudents: number
  currentStudents: number
  description: string
  status: number
  createdAt: string
}

// 成绩
export interface Score {
  id: number
  studentId: number
  studentNo: string
  studentName: string
  courseId: number
  courseCode: string
  courseName: string
  credit: number
  usualScore: number
  midtermScore: number
  finalScore: number
  totalScore: number
  gpa: number
  semester: string
  status: number
  remark: string
  createdAt: string
}

// 仪表盘统计
export interface DashboardStats {
  studentCount: number
  teacherCount: number
  classCount: number
  courseCount: number
  studentsByClass: ChartData[]
  studentsByGender: ChartData[]
  coursesByType: ChartData[]
}

// 图表数据
export interface ChartData {
  name: string
  value: number
}
