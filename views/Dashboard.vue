<template>
  <div class="dashboard">
    <!-- 统计卡片 -->
    <div class="stat-cards">
      <div class="stat-card">
        <div class="stat-icon"><el-icon><Avatar /></el-icon></div>
        <div class="stat-title">学生总数</div>
        <div class="stat-value">{{ stats.studentCount }}</div>
      </div>
      <div class="stat-card success">
        <div class="stat-icon"><el-icon><User /></el-icon></div>
        <div class="stat-title">教师总数</div>
        <div class="stat-value">{{ stats.teacherCount }}</div>
      </div>
      <div class="stat-card warning">
        <div class="stat-icon"><el-icon><OfficeBuilding /></el-icon></div>
        <div class="stat-title">班级总数</div>
        <div class="stat-value">{{ stats.classCount }}</div>
      </div>
      <div class="stat-card info">
        <div class="stat-icon"><el-icon><Reading /></el-icon></div>
        <div class="stat-title">课程总数</div>
        <div class="stat-value">{{ stats.courseCount }}</div>
      </div>
    </div>

    <!-- 图表区域 -->
    <el-row :gutter="16">
      <el-col :xs="24" :sm="24" :md="12" :lg="12">
        <div class="chart-container">
          <div class="chart-title">各班级学生人数</div>
          <div ref="classChartRef" class="chart"></div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="24" :md="12" :lg="12">
        <div class="chart-container">
          <div class="chart-title">学生性别分布</div>
          <div ref="genderChartRef" class="chart"></div>
        </div>
      </el-col>
    </el-row>

    <el-row :gutter="16" class="mt-md">
      <el-col :xs="24" :sm="24" :md="12" :lg="12">
        <div class="chart-container">
          <div class="chart-title">课程类型分布</div>
          <div ref="courseChartRef" class="chart"></div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="24" :md="12" :lg="12">
        <div class="chart-container">
          <div class="chart-title">快捷入口</div>
          <div class="quick-links">
            <el-button type="primary" plain @click="$router.push('/education/student')">
              <el-icon><Avatar /></el-icon>学生管理
            </el-button>
            <el-button type="success" plain @click="$router.push('/education/teacher')">
              <el-icon><User /></el-icon>教师管理
            </el-button>
            <el-button type="warning" plain @click="$router.push('/education/course')">
              <el-icon><Reading /></el-icon>课程管理
            </el-button>
            <el-button type="danger" plain @click="$router.push('/education/score')">
              <el-icon><Document /></el-icon>成绩管理
            </el-button>
          </div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import { statisticsApi } from '@/api/statistics'
import type { DashboardStats } from '@/types'

const stats = reactive<DashboardStats>({
  studentCount: 0,
  teacherCount: 0,
  classCount: 0,
  courseCount: 0,
  studentsByClass: [],
  studentsByGender: [],
  coursesByType: []
})

const classChartRef = ref<HTMLElement>()
const genderChartRef = ref<HTMLElement>()
const courseChartRef = ref<HTMLElement>()

let classChart: echarts.ECharts | null = null
let genderChart: echarts.ECharts | null = null
let courseChart: echarts.ECharts | null = null

const fetchData = async () => {
  try {
    const res = await statisticsApi.getDashboard()
    Object.assign(stats, res.data)
    initCharts()
  } catch (error) {
    console.error('获取统计数据失败', error)
  }
}

const initCharts = () => {
  // 班级学生柱状图
  if (classChartRef.value) {
    classChart = echarts.init(classChartRef.value)
    classChart.setOption({
      tooltip: { trigger: 'axis' },
      xAxis: {
        type: 'category',
        data: stats.studentsByClass.map(item => item.name),
        axisLabel: { rotate: 30 }
      },
      yAxis: { type: 'value' },
      series: [{
        type: 'bar',
        data: stats.studentsByClass.map(item => item.value),
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#83bff6' },
            { offset: 1, color: '#188df0' }
          ])
        }
      }]
    })
  }

  // 性别饼图
  if (genderChartRef.value) {
    genderChart = echarts.init(genderChartRef.value)
    genderChart.setOption({
      tooltip: { trigger: 'item' },
      legend: { bottom: 10 },
      series: [{
        type: 'pie',
        radius: ['40%', '70%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: { show: true, formatter: '{b}: {c}人' },
        data: stats.studentsByGender.map(item => ({
          name: item.name,
          value: item.value
        }))
      }]
    })
  }

  // 课程类型饼图
  if (courseChartRef.value) {
    courseChart = echarts.init(courseChartRef.value)
    courseChart.setOption({
      tooltip: { trigger: 'item' },
      legend: { bottom: 10 },
      series: [{
        type: 'pie',
        radius: '60%',
        data: stats.coursesByType.map(item => ({
          name: item.name,
          value: item.value
        })),
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }]
    })
  }
}

const handleResize = () => {
  classChart?.resize()
  genderChart?.resize()
  courseChart?.resize()
}

onMounted(() => {
  fetchData()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  classChart?.dispose()
  genderChart?.dispose()
  courseChart?.dispose()
})
</script>

<style lang="scss" scoped>
.dashboard {
  padding: 0;
}

.quick-links {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding: 20px 0;
  
  .el-button {
    flex: 1;
    min-width: 120px;
    height: 60px;
    font-size: 14px;
    
    .el-icon {
      margin-right: 8px;
      font-size: 20px;
    }
  }
}
</style>
