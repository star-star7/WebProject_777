<template>
  <div class="team-page">
    <div class="page-header">
      <h1>开发团队</h1>
      <p class="subtitle">感谢每一位成员的付出与贡献</p>
    </div>

    <el-row :gutter="20" justify="center">
      <el-col :xs="24" :sm="12" :md="8" :lg="6" v-for="member in teamMembers" :key="member.name">
        <el-card class="member-card" shadow="hover">
          <div class="member-avatar">
            <el-avatar :size="100" :src="member.avatar">
              {{ member.name.charAt(0) }}
            </el-avatar>
          </div>
          <div class="member-info">
            <h3>{{ member.name }}</h3>
            <el-tag :type="member.tagType" size="small">{{ member.role }}</el-tag>
            <p class="description">{{ member.description }}</p>
            <div class="tasks">
              <span class="label">负责模块：</span>
              <el-tag v-for="task in member.tasks" :key="task" size="small" class="task-tag">
                {{ task }}
              </el-tag>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card class="contribution-card mt-lg">
      <template #header>
        <div class="card-header">
          <el-icon><DataAnalysis /></el-icon>
          <span>分工说明</span>
        </div>
      </template>
      <el-table :data="workDivision" stripe border>
        <el-table-column label="模块" prop="module" width="150" />
        <el-table-column label="功能描述" prop="description" />
        <el-table-column label="负责人" prop="owner" width="100" />
        <el-table-column label="工作量占比" width="120">
          <template #default="{ row }">
            <el-progress :percentage="row.percentage" :color="getProgressColor(row.percentage)" />
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
const teamMembers = [
  {
    name: '张三',
    role: '项目组长',
    tagType: 'danger',
    avatar: '',
    description: '负责项目整体架构设计和核心功能开发',
    tasks: ['系统架构', '用户认证', '权限管理']
  },
  {
    name: '李四',
    role: '前端开发',
    tagType: 'primary',
    avatar: '',
    description: '负责前端页面开发和用户体验优化',
    tasks: ['页面开发', 'UI设计', '数据可视化']
  },
  {
    name: '王五',
    role: '后端开发',
    tagType: 'success',
    avatar: '',
    description: '负责后端接口开发和数据库设计',
    tasks: ['接口开发', '数据库设计', '性能优化']
  },
  {
    name: '赵六',
    role: '测试',
    tagType: 'warning',
    avatar: '',
    description: '负责系统测试和文档编写',
    tasks: ['功能测试', '文档编写', 'Bug修复']
  }
]

const workDivision = [
  { module: '用户管理', description: '用户注册、登录、权限管理、角色分配', owner: '张三', percentage: 20 },
  { module: '学生管理', description: '学生信息CRUD、批量导入导出', owner: '李四', percentage: 20 },
  { module: '教师管理', description: '教师信息管理、课程分配', owner: '王五', percentage: 15 },
  { module: '班级课程', description: '班级管理、课程管理、选课系统', owner: '王五', percentage: 20 },
  { module: '成绩管理', description: '成绩录入、统计分析、报表导出', owner: '李四', percentage: 15 },
  { module: '系统测试', description: '功能测试、性能测试、文档编写', owner: '赵六', percentage: 10 }
]

const getProgressColor = (percentage: number) => {
  if (percentage >= 20) return '#67C23A'
  if (percentage >= 15) return '#409EFF'
  return '#E6A23C'
}
</script>

<style lang="scss" scoped>
.team-page {
  .page-header {
    text-align: center;
    margin-bottom: 32px;
    h1 {
      font-size: 32px;
      color: #303133;
      margin-bottom: 8px;
    }
    .subtitle {
      color: #909399;
      font-size: 16px;
    }
  }

  .member-card {
    text-align: center;
    margin-bottom: 20px;
    
    .member-avatar {
      padding: 20px 0;
    }
    
    .member-info {
      h3 {
        margin: 12px 0 8px;
        color: #303133;
      }
      
      .description {
        color: #909399;
        font-size: 13px;
        margin: 12px 0;
        min-height: 40px;
      }
      
      .tasks {
        margin-top: 12px;
        .label {
          font-size: 12px;
          color: #909399;
        }
        .task-tag {
          margin: 4px 2px;
        }
      }
    }
  }

  .card-header {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 500;
  }
}
</style>
