<template>
  <div class="page-container">
    <!-- 搜索区域 -->
    <div class="search-form">
      <el-form :inline="true" :model="queryParams">
        <el-form-item label="课程">
          <el-select v-model="queryParams.courseId" placeholder="请选择课程" clearable filterable>
            <el-option v-for="c in courseList" :key="c.id" :label="c.courseName" :value="c.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="学期">
          <el-input v-model="queryParams.semester" placeholder="如：2024-2025-1" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch"><el-icon><Search /></el-icon>搜索</el-button>
          <el-button @click="resetQuery"><el-icon><Refresh /></el-icon>重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 数据表格 -->
    <el-table v-loading="loading" :data="tableData" stripe border>
      <el-table-column label="学号" prop="studentNo" width="120" />
      <el-table-column label="姓名" prop="studentName" width="100" />
      <el-table-column label="课程" prop="courseName" width="150" />
      <el-table-column label="学分" prop="credit" width="80" />
      <el-table-column label="平时成绩" width="100">
        <template #default="{ row }">
          <span :class="getScoreClass(row.usualScore)">{{ row.usualScore ?? '-' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="期中成绩" width="100">
        <template #default="{ row }">
          <span :class="getScoreClass(row.midtermScore)">{{ row.midtermScore ?? '-' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="期末成绩" width="100">
        <template #default="{ row }">
          <span :class="getScoreClass(row.finalScore)">{{ row.finalScore ?? '-' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="总成绩" width="100">
        <template #default="{ row }">
          <span :class="getScoreClass(row.totalScore)" style="font-weight: 600">{{ row.totalScore ?? '-' }}</span>
        </template>
      </el-table-column>
      <el-table-column label="绩点" prop="gpa" width="80" />
      <el-table-column label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="['info', 'warning', 'success'][row.status]" size="small">
            {{ ['未录入', '已录入', '已确认'][row.status] }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="180" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" link size="small" @click="handleInputScore(row)">录入成绩</el-button>
          <el-button 
            v-if="row.status === 1" 
            type="success" 
            link 
            size="small" 
            @click="handleConfirm(row)"
          >
            确认
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <el-pagination class="mt-md" v-model:current-page="queryParams.page" v-model:page-size="queryParams.size"
      :page-sizes="[10, 20, 50]" :total="total" layout="total, sizes, prev, pager, next, jumper"
      @size-change="fetchData" @current-change="fetchData" />

    <!-- 录入成绩对话框 -->
    <el-dialog v-model="scoreDialogVisible" title="录入成绩" width="500px">
      <el-form ref="scoreFormRef" :model="scoreForm" :rules="scoreRules" label-width="80px">
        <el-form-item label="学生">
          <el-input :value="`${scoreForm.studentNo} - ${scoreForm.studentName}`" disabled />
        </el-form-item>
        <el-form-item label="课程">
          <el-input :value="scoreForm.courseName" disabled />
        </el-form-item>
        <el-form-item label="平时成绩" prop="usualScore">
          <el-input-number v-model="scoreForm.usualScore" :min="0" :max="100" :precision="1" style="width: 100%" />
        </el-form-item>
        <el-form-item label="期中成绩" prop="midtermScore">
          <el-input-number v-model="scoreForm.midtermScore" :min="0" :max="100" :precision="1" style="width: 100%" />
        </el-form-item>
        <el-form-item label="期末成绩" prop="finalScore">
          <el-input-number v-model="scoreForm.finalScore" :min="0" :max="100" :precision="1" style="width: 100%" />
        </el-form-item>
        <el-form-item label="备注">
          <el-input v-model="scoreForm.remark" type="textarea" :rows="2" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="scoreDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmitScore">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import { scoreApi } from '@/api/score'
import { courseApi } from '@/api/course'
import type { Score, Course } from '@/types'

const loading = ref(false)
const submitLoading = ref(false)
const tableData = ref<Score[]>([])
const courseList = ref<Course[]>([])
const total = ref(0)
const scoreDialogVisible = ref(false)
const scoreFormRef = ref<FormInstance>()

const queryParams = reactive({
  page: 1, size: 10, courseId: undefined as number | undefined, semester: ''
})

const scoreForm = reactive({
  id: 0, studentNo: '', studentName: '', courseName: '',
  usualScore: undefined as number | undefined,
  midtermScore: undefined as number | undefined,
  finalScore: undefined as number | undefined,
  remark: ''
})

const scoreRules: FormRules = {
  usualScore: [{ required: true, message: '请输入平时成绩', trigger: 'blur' }],
  midtermScore: [{ required: true, message: '请输入期中成绩', trigger: 'blur' }],
  finalScore: [{ required: true, message: '请输入期末成绩', trigger: 'blur' }]
}

const getScoreClass = (score: number | undefined) => {
  if (score === undefined || score === null) return ''
  if (score >= 90) return 'score-excellent'
  if (score >= 60) return 'score-pass'
  return 'score-fail'
}

const fetchData = async () => {
  loading.value = true
  try {
    const res = await scoreApi.getPage(queryParams)
    tableData.value = res.data.records
    total.value = res.data.total
  } finally { loading.value = false }
}

const fetchCourses = async () => {
  const res = await courseApi.getAll()
  courseList.value = res.data
}

const handleSearch = () => { queryParams.page = 1; fetchData() }
const resetQuery = () => { queryParams.courseId = undefined; queryParams.semester = ''; handleSearch() }

const handleInputScore = (row: Score) => {
  Object.assign(scoreForm, {
    id: row.id,
    studentNo: row.studentNo,
    studentName: row.studentName,
    courseName: row.courseName,
    usualScore: row.usualScore,
    midtermScore: row.midtermScore,
    finalScore: row.finalScore,
    remark: row.remark || ''
  })
  scoreDialogVisible.value = true
}

const handleSubmitScore = async () => {
  const valid = await scoreFormRef.value?.validate()
  if (!valid) return
  submitLoading.value = true
  try {
    await scoreApi.inputScore(scoreForm.id, {
      usualScore: scoreForm.usualScore,
      midtermScore: scoreForm.midtermScore,
      finalScore: scoreForm.finalScore,
      remark: scoreForm.remark
    })
    ElMessage.success('成绩录入成功')
    scoreDialogVisible.value = false
    fetchData()
  } finally { submitLoading.value = false }
}

const handleConfirm = (row: Score) => {
  ElMessageBox.confirm(`确定要确认学生"${row.studentName}"的成绩吗？确认后不可修改。`, '提示', { type: 'warning' })
    .then(async () => {
      await scoreApi.confirmScore(row.id)
      ElMessage.success('成绩已确认')
      fetchData()
    })
}

onMounted(() => { fetchData(); fetchCourses() })
</script>

<style scoped>
.score-excellent { color: #67c23a; font-weight: 500; }
.score-pass { color: #409eff; }
.score-fail { color: #f56c6c; font-weight: 500; }
</style>
