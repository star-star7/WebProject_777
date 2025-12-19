import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { useUserStore } from '@/store/user'

// 路由配置
const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue'),
    meta: { title: '登录', requiresAuth: false }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/Register.vue'),
    meta: { title: '注册', requiresAuth: false }
  },
  {
    path: '/',
    component: () => import('@/components/layout/Layout.vue'),
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard.vue'),
        meta: { title: '首页', icon: 'House' }
      },
      // 系统管理
      {
        path: 'system/user',
        name: 'SystemUser',
        component: () => import('@/views/system/User.vue'),
        meta: { title: '用户管理', icon: 'User' }
      },
      {
        path: 'system/role',
        name: 'SystemRole',
        component: () => import('@/views/system/Role.vue'),
        meta: { title: '角色管理', icon: 'UserFilled' }
      },
      {
        path: 'system/menu',
        name: 'SystemMenu',
        component: () => import('@/views/system/Menu.vue'),
        meta: { title: '菜单管理', icon: 'Menu' }
      },
      // 教学管理
      {
        path: 'education/student',
        name: 'EducationStudent',
        component: () => import('@/views/education/Student.vue'),
        meta: { title: '学生管理', icon: 'Avatar' }
      },
      {
        path: 'education/teacher',
        name: 'EducationTeacher',
        component: () => import('@/views/education/Teacher.vue'),
        meta: { title: '教师管理', icon: 'User' }
      },
      {
        path: 'education/class',
        name: 'EducationClass',
        component: () => import('@/views/education/Class.vue'),
        meta: { title: '班级管理', icon: 'OfficeBuilding' }
      },
      {
        path: 'education/course',
        name: 'EducationCourse',
        component: () => import('@/views/education/Course.vue'),
        meta: { title: '课程管理', icon: 'Reading' }
      },
      {
        path: 'education/score',
        name: 'EducationScore',
        component: () => import('@/views/education/Score.vue'),
        meta: { title: '成绩管理', icon: 'Document' }
      },
      // 数据统计
      {
        path: 'statistics/student',
        name: 'StatisticsStudent',
        component: () => import('@/views/statistics/StudentStats.vue'),
        meta: { title: '学生统计', icon: 'PieChart' }
      },
      {
        path: 'statistics/score',
        name: 'StatisticsScore',
        component: () => import('@/views/statistics/ScoreStats.vue'),
        meta: { title: '成绩分析', icon: 'TrendCharts' }
      },
      // 关于系统
      {
        path: 'about/project',
        name: 'AboutProject',
        component: () => import('@/views/about/Project.vue'),
        meta: { title: '项目介绍', icon: 'Files' }
      },
      {
        path: 'about/team',
        name: 'AboutTeam',
        component: () => import('@/views/about/Team.vue'),
        meta: { title: '团队介绍', icon: 'UserFilled' }
      },
      // 个人中心
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('@/views/Profile.vue'),
        meta: { title: '个人中心', icon: 'User' }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFound.vue'),
    meta: { title: '404', requiresAuth: false }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  document.title = `${to.meta.title || '页面'} - 学生信息管理系统`

  const userStore = useUserStore()
  const requiresAuth = to.meta.requiresAuth !== false

  if (requiresAuth && !userStore.isLoggedIn) {
    // 需要登录但未登录
    next({ path: '/login', query: { redirect: to.fullPath } })
  } else if (!requiresAuth && userStore.isLoggedIn && (to.path === '/login' || to.path === '/register')) {
    // 已登录访问登录/注册页
    next({ path: '/' })
  } else {
    next()
  }
})

export default router
