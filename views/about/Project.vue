<template>
  <div class="about-page">
    <div class="page-header">
      <h1>学生信息管理系统</h1>
      <p class="subtitle">Web技术课程设计作品</p>
    </div>

    <el-row :gutter="20">
      <el-col :xs="24" :sm="24" :md="16" :lg="16">
        <el-card class="intro-card">
          <template #header>
            <div class="card-header">
              <el-icon><Document /></el-icon>
              <span>项目简介</span>
            </div>
          </template>
          <div class="content">
            <p>本系统是一个基于现代Web技术栈开发的学生信息管理系统，旨在为教育机构提供高效、便捷的学生信息管理解决方案。</p>
            <p>系统涵盖了用户管理、学生管理、教师管理、班级管理、课程管理、成绩管理等核心功能模块，并提供了丰富的数据统计和可视化展示功能。</p>
          </div>
        </el-card>

        <el-card class="feature-card mt-md">
          <template #header>
            <div class="card-header">
              <el-icon><Star /></el-icon>
              <span>核心功能</span>
            </div>
          </template>
          <el-row :gutter="16">
            <el-col :span="8" v-for="feature in features" :key="feature.title">
              <div class="feature-item">
                <el-icon :size="32" :color="feature.color"><component :is="feature.icon" /></el-icon>
                <h4>{{ feature.title }}</h4>
                <p>{{ feature.desc }}</p>
              </div>
            </el-col>
          </el-row>
        </el-card>
      </el-col>

      <el-col :xs="24" :sm="24" :md="8" :lg="8">
        <el-card class="tech-card">
          <template #header>
            <div class="card-header">
              <el-icon><Setting /></el-icon>
              <span>技术栈</span>
            </div>
          </template>
          <div class="tech-list">
            <div class="tech-section">
              <h4>前端技术</h4>
              <el-tag v-for="tech in frontendTech" :key="tech" class="tech-tag">{{ tech }}</el-tag>
            </div>
            <el-divider />
            <div class="tech-section">
              <h4>后端技术</h4>
              <el-tag v-for="tech in backendTech" :key="tech" type="success" class="tech-tag">{{ tech }}</el-tag>
            </div>
            <el-divider />
            <div class="tech-section">
              <h4>开发工具</h4>
              <el-tag v-for="tech in tools" :key="tech" type="warning" class="tech-tag">{{ tech }}</el-tag>
            </div>
          </div>
        </el-card>

        <el-card class="mt-md">
          <template #header>
            <div class="card-header">
              <el-icon><InfoFilled /></el-icon>
              <span>项目信息</span>
            </div>
          </template>
          <el-descriptions :column="1" border>
            <el-descriptions-item label="课程名称">Web技术</el-descriptions-item>
            <el-descriptions-item label="项目名称">学生信息管理系统</el-descriptions-item>
            <el-descriptions-item label="开发周期">2024年秋季学期</el-descriptions-item>
            <el-descriptions-item label="版本">v1.0.0</el-descriptions-item>
          </el-descriptions>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
const features = [
  { icon: 'User', title: '用户管理', desc: '支持多角色权限控制', color: '#409EFF' },
  { icon: 'Avatar', title: '学生管理', desc: '学生信息增删改查', color: '#67C23A' },
  { icon: 'UserFilled', title: '教师管理', desc: '教师档案管理', color: '#E6A23C' },
  { icon: 'OfficeBuilding', title: '班级管理', desc: '班级信息维护', color: '#F56C6C' },
  { icon: 'Reading', title: '课程管理', desc: '课程选课管理', color: '#909399' },
  { icon: 'Document', title: '成绩管理', desc: '成绩录入统计', color: '#00D1B2' }
]

const frontendTech = ['Vue 3', 'TypeScript', 'Vite', 'Element Plus', 'Pinia', 'Vue Router', 'ECharts', 'Axios', 'Sass']
const backendTech = ['Spring Boot 3', 'Spring Security', 'JWT', 'Spring Data JPA', 'SQLite', 'Maven']
const tools = ['VS Code', 'IntelliJ IDEA', 'Git', 'Node.js 16+', 'JDK 17']
</script>

<style lang="scss" scoped>
.about-page {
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

  .card-header {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 500;
  }

  .content {
    line-height: 1.8;
    color: #606266;
    p {
      margin-bottom: 12px;
      text-indent: 2em;
    }
  }

  .feature-item {
    text-align: center;
    padding: 20px;
    h4 {
      margin: 12px 0 8px;
      color: #303133;
    }
    p {
      color: #909399;
      font-size: 13px;
    }
  }

  .tech-section {
    h4 {
      color: #303133;
      margin-bottom: 12px;
    }
  }

  .tech-tag {
    margin: 4px;
  }
}
</style>
