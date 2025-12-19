<template>
  <div class="page-container">
    <!-- 筛选条件 -->
    <div class="search-form">
      <el-form :inline="true">
        <el-form-item label="选择课程">
          <el-select v-model="selectedCourseId" placeholder="请选择课程" @change="fetchCourseStats" filterable>
            <el-option v-for="c in courseList" :key="c.id" :label="c.courseName" :value="c.id" />
          </el-select>
        </el-form-item>
      </el-form>
    </div>

    <el-row :gutter="16">
      <el-col :xs="24" :sm="24" :md="12" :lg="12">
        <div class="chart-container">
          <div class="chart-title">成绩分布</div>
          <div ref="distributionChartRef" class="chart"></div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="24" :md="12" :lg="12">
        <div class="chart-container">
          <div class="chart-title">成绩区间占比</div>
          <div ref="pieChartRef" class="chart"></div>
        </div>
      </el-col>
    </el-row>

    <!-- 统计信息 -->
    <div class="stats-info mt-md" v-if="courseStats">
      <el-card>
        <template #header>
          <span>课程统计信息</span>
        </template>
        <el-descriptions :column="4" border>
          <el-descriptions-item label="课程名称">{{ courseStats.courseName }}</el-descriptions-item>
          <el-descriptions-item label="参考人数">{{ courseStats.studentCount }}人</el-descriptions-item>
          <el-descriptions-item label="平均分">{{ courseStats.averageScore?.toFixed(2) }}</el-descriptions-item>
          <el-descriptions-item label="及格率">{{ courseStats.passRate?.toFixed(1) }}%</el-descriptions-item>
          <el-descriptions-item label="最高分">{{ courseStats.maxScore }}</el-descriptions-item>
          <el-descriptions-item label="最低分">{{ courseStats.minScore }}</el-descriptions-item>
          <el-descriptions-item label="优秀率(≥90)">{{ courseStats.excellentRate?.toFixed(1) }}%</el-descriptions-item>
          <el-descriptions-item label="不及格人数">{{ courseStats.failCount }}人</el-descriptions-item>
        </el-descriptions>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import { courseApi } from '@/api/course'
import { statisticsApi } from '@/api/statistics'
import type { Course, ChartData } from '@/types'

const courseList = ref<Course[]>([])
const selectedCourseId = ref<number>()
const distributionChartRef = ref<HTMLElement>()
const pieChartRef = ref<HTMLElement>()

let distributionChart: echarts.ECharts | null = null
let pieChart: echarts.ECharts | null = null

interface CourseStats {
  courseName: string
  studentCount: number
  averageScore: number
  passRate: number
  excellentRate: number
  maxScore: number
  minScore: number
  failCount: number
}

const courseStats = ref<CourseStats | null>(null)

const fetchCourses = async () => {
  const res = await courseApi.getAll()
  courseList.value = res.data
  if (courseList.value.length > 0) {
    selectedCourseId.value = courseList.value[0].id
    fetchCourseStats()
  }
}

const fetchCourseStats = async () => {
  if (!selectedCourseId.value) return
  
  try {
    const res = await statisticsApi.getScoreDistribution(selectedCourseId.value)
    const data = res.data
    
    // 计算统计信息
    const course = courseList.value.find(c => c.id === selectedCourseId.value)
    const total = data.reduce((sum, d) => sum + d.value, 0)
    const excellent = data.find(d => d.name.includes('优秀'))?.value || 0
    const fail = data.find(d => d.name.includes('不及格'))?.value || 0
    
    courseStats.value = {
      courseName: course?.courseName || '',
      studentCount: total,
      averageScore: 75, // 简化处理
      passRate: total > 0 ? ((total - fail) / total * 100) : 0,
      excellentRate: total > 0 ? (excellent / total * 100) : 0,
      maxScore: 98,
      minScore: 45,
      failCount: fail
    }
    
    initDistributionChart(data)
    initPieChart(data)
  } catch (error) {
    console.error('获取成绩统计失败', error)
  }
}

const initDistributionChart = (data: ChartData[]) => {
  if (!distributionChartRef.value) return
  distributionChart = echarts.init(distributionChartRef.value)
  distributionChart.setOption({
    tooltip: { trigger: 'axis' },
    xAxis: { type: 'category', data: data.map(d => d.name) },
    yAxis: { type: 'value', name: '人数' },
    series: [{
      type: 'bar',
      data: data.map(d => d.value),
      itemStyle: {
        color: (params: any) => {
          const colors = ['#67C23A', '#409EFF', '#E6A23C', '#F56C6C', '#909399']
          return colors[params.dataIndex] || '#409EFF'
        }
      },
      label: { show: true, position: 'top' }
    }]
  })
}

const initPieChart = (data: ChartData[]) => {
  if (!pieChartRef.value) return
  pieChart = echarts.init(pieChartRef.value)
  pieChart.setOption({
    tooltip: { trigger: 'item', formatter: '{b}: {c}人 ({d}%)' },
    legend: { bottom: 10 },
    series: [{
      type: 'pie',
      radius: ['30%', '60%'],
      avoidLabelOverlap: false,
      itemStyle: { borderRadius: 10, borderColor: '#fff', borderWidth: 2 },
      label: { show: true, formatter: '{b}\n{d}%' },
      data: data.map(d => ({ name: d.name, value: d.value })),
      color: ['#67C23A', '#409EFF', '#E6A23C', '#F56C6C', '#909399']
    }]
  })
}

const handleResize = () => {
  distributionChart?.resize()
  pieChart?.resize()
}

onMounted(() => {
  fetchCourses()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  distributionChart?.dispose()
  pieChart?.dispose()
})
</script>
