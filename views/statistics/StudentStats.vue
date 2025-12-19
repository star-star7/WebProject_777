<template>
  <div class="page-container">
    <el-row :gutter="16">
      <el-col :xs="24" :sm="12" :md="12" :lg="12">
        <div class="chart-container">
          <div class="chart-title">各班级学生人数分布</div>
          <div ref="classChartRef" class="chart"></div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="12" :md="12" :lg="12">
        <div class="chart-container">
          <div class="chart-title">学生性别分布</div>
          <div ref="genderChartRef" class="chart"></div>
        </div>
      </el-col>
    </el-row>

    <el-row :gutter="16" class="mt-md">
      <el-col :xs="24" :sm="12" :md="12" :lg="12">
        <div class="chart-container">
          <div class="chart-title">教师院系分布</div>
          <div ref="departmentChartRef" class="chart"></div>
        </div>
      </el-col>
      <el-col :xs="24" :sm="12" :md="12" :lg="12">
        <div class="chart-container">
          <div class="chart-title">课程类型分布</div>
          <div ref="courseChartRef" class="chart"></div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import { statisticsApi } from '@/api/statistics'
import type { ChartData } from '@/types'

const classChartRef = ref<HTMLElement>()
const genderChartRef = ref<HTMLElement>()
const departmentChartRef = ref<HTMLElement>()
const courseChartRef = ref<HTMLElement>()

let classChart: echarts.ECharts | null = null
let genderChart: echarts.ECharts | null = null
let departmentChart: echarts.ECharts | null = null
let courseChart: echarts.ECharts | null = null

const initClassChart = (data: ChartData[]) => {
  if (!classChartRef.value) return
  classChart = echarts.init(classChartRef.value)
  classChart.setOption({
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
    xAxis: { type: 'category', data: data.map(d => d.name), axisLabel: { rotate: 30 } },
    yAxis: { type: 'value' },
    series: [{
      type: 'bar',
      data: data.map(d => d.value),
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#83bff6' },
          { offset: 0.5, color: '#188df0' },
          { offset: 1, color: '#188df0' }
        ])
      },
      emphasis: { itemStyle: { color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        { offset: 0, color: '#2378f7' },
        { offset: 0.7, color: '#2378f7' },
        { offset: 1, color: '#83bff6' }
      ]) } }
    }]
  })
}

const initGenderChart = (data: ChartData[]) => {
  if (!genderChartRef.value) return
  genderChart = echarts.init(genderChartRef.value)
  genderChart.setOption({
    tooltip: { trigger: 'item', formatter: '{b}: {c}人 ({d}%)' },
    legend: { orient: 'vertical', left: 'left' },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      avoidLabelOverlap: false,
      itemStyle: { borderRadius: 10, borderColor: '#fff', borderWidth: 2 },
      label: { show: true, formatter: '{b}: {c}人' },
      data: data.map(d => ({ name: d.name, value: d.value })),
      color: ['#409EFF', '#F56C6C', '#909399']
    }]
  })
}

const initDepartmentChart = (data: ChartData[]) => {
  if (!departmentChartRef.value) return
  departmentChart = echarts.init(departmentChartRef.value)
  departmentChart.setOption({
    tooltip: { trigger: 'item' },
    legend: { bottom: 10 },
    series: [{
      type: 'pie',
      radius: '60%',
      data: data.map(d => ({ name: d.name, value: d.value })),
      emphasis: {
        itemStyle: {
          shadowBlur: 10, shadowOffsetX: 0, shadowColor: 'rgba(0, 0, 0, 0.5)'
        }
      }
    }]
  })
}

const initCourseChart = (data: ChartData[]) => {
  if (!courseChartRef.value) return
  courseChart = echarts.init(courseChartRef.value)
  courseChart.setOption({
    tooltip: { trigger: 'axis' },
    legend: { data: ['课程数量'] },
    xAxis: { type: 'category', data: data.map(d => d.name) },
    yAxis: { type: 'value' },
    series: [{
      name: '课程数量',
      type: 'bar',
      data: data.map(d => d.value),
      itemStyle: { color: '#67C23A' }
    }]
  })
}

const fetchData = async () => {
  try {
    const [classRes, genderRes, deptRes, courseRes] = await Promise.all([
      statisticsApi.getStudentsByClass(),
      statisticsApi.getStudentsByGender(),
      statisticsApi.getTeachersByDepartment(),
      statisticsApi.getCoursesByType()
    ])
    initClassChart(classRes.data)
    initGenderChart(genderRes.data)
    initDepartmentChart(deptRes.data)
    initCourseChart(courseRes.data)
  } catch (error) {
    console.error('获取统计数据失败', error)
  }
}

const handleResize = () => {
  classChart?.resize()
  genderChart?.resize()
  departmentChart?.resize()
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
  departmentChart?.dispose()
  courseChart?.dispose()
})
</script>
