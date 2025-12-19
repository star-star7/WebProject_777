import dayjs from 'dayjs'

// 日期格式化
export const formatDate = (date: string | Date, format = 'YYYY-MM-DD'): string => {
  if (!date) return ''
  return dayjs(date).format(format)
}

// 日期时间格式化
export const formatDateTime = (date: string | Date, format = 'YYYY-MM-DD HH:mm:ss'): string => {
  if (!date) return ''
  return dayjs(date).format(format)
}

// 性别文本
export const getGenderText = (gender: number): string => {
  const map: Record<number, string> = {
    0: '未知',
    1: '男',
    2: '女'
  }
  return map[gender] || '未知'
}

// 状态文本
export const getStatusText = (status: number): string => {
  return status === 1 ? '启用' : '禁用'
}

// 用户类型文本
export const getUserTypeText = (userType: number): string => {
  const map: Record<number, string> = {
    1: '管理员',
    2: '教师',
    3: '学生'
  }
  return map[userType] || '未知'
}

// 学生状态文本
export const getStudentStatusText = (status: number): string => {
  const map: Record<number, string> = {
    1: '在读',
    2: '休学',
    3: '退学',
    4: '毕业'
  }
  return map[status] || '未知'
}

// 课程类型文本
export const getCourseTypeText = (type: number): string => {
  const map: Record<number, string> = {
    1: '必修课',
    2: '选修课',
    3: '公选课'
  }
  return map[type] || '其他'
}

// 成绩状态文本
export const getScoreStatusText = (status: number): string => {
  const map: Record<number, string> = {
    0: '未录入',
    1: '已录入',
    2: '已确认'
  }
  return map[status] || '未知'
}

// 防抖函数
export const debounce = <T extends (...args: any[]) => any>(fn: T, delay: number) => {
  let timer: ReturnType<typeof setTimeout> | null = null
  return function (this: any, ...args: Parameters<T>) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      fn.apply(this, args)
    }, delay)
  }
}

// 节流函数
export const throttle = <T extends (...args: any[]) => any>(fn: T, delay: number) => {
  let last = 0
  return function (this: any, ...args: Parameters<T>) {
    const now = Date.now()
    if (now - last > delay) {
      last = now
      fn.apply(this, args)
    }
  }
}

// 深拷贝
export const deepClone = <T>(obj: T): T => {
  return JSON.parse(JSON.stringify(obj))
}

// 生成随机字符串
export const randomString = (length = 8): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}
