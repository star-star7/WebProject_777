<template>
  <div class="page-container">
    <!-- 搜索区域 -->
    <div class="search-form">
      <el-form :inline="true" :model="queryParams">
        <el-form-item label="关键词">
          <el-input v-model="queryParams.keyword" placeholder="课程名称/编号" clearable @keyup.enter="handleSearch" />
        </el-form-item>
        <el-form-item label="课程类型">
          <el-select v-model="queryParams.courseType" placeholder="请选择" clearable>
            <el-option label="必修课" :value="1" />
            <el-option label="选修课" :value="2" />
            <el-option label="公选课" :value="3" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch"><el-icon><Search /></el-icon>搜索</el-button>
          <el-button @click="resetQuery"><el-icon><Refresh /></el-icon>重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 工具栏 -->
    <div class="toolbar">
      <el-button type="primary" @click="handleAdd"><el-icon><Plus /></el-icon>新增课程</el-button>
    </div>

    <!-- 数据表格 -->
    <el-table v-loading="loading" :data="tableData" stripe border>
      <el-table-column label="课程编号" prop="courseCode" width="120" />
      <el-table-column label="课程名称" prop="courseName" width="150" />
      <el-table-column label="学分" prop="credit" width="80" />
      <el-table-column label="学时" prop="hours" width="80" />
      <el-table-column label="课程类型" width="100">
        <template #default="{ row }">
          <el-tag :type="['', 'primary', 'success', 'warning'][row.courseType]" size="small">
            {{ ['', '必修课', '选修课', '公选课'][row.courseType] }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="授课教师" prop="teacherName" width="100" />
      <el-table-column label="开课院系" prop="department" width="120" />
      <el-table-column label="学期" prop="semester" width="120" />
      <el-table-column label="选课人数" width="100">
        <template #default="{ row }">
          {{ row.currentStudents }} / {{ row.maxStudents }}
        </template>
      </el-table-column>
      <el-table-column label="状态" width="80">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'info'" size="small">
            {{ row.status === 1 ? '开课中' : '已结课' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="150" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" link size="small" @click="handleEdit(row)">编辑</el-button>
          <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <el-pagination class="mt-md" v-model:current-page="queryParams.page" v-model:page-size="queryParams.size"
      :page-sizes="[10, 20, 50]" :total="total" layout="total, sizes, prev, pager, next, jumper"
      @size-change="fetchData" @current-change="fetchData" />

    <!-- 新增/编辑对话框 -->
    <el-dialog v-model="dialogVisible" :title="form.id ? '编辑课程' : '新增课程'" width="700px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="课程编号" prop="courseCode">
              <el-input v-model="form.courseCode" placeholder="如：CS1001" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="课程名称" prop="courseName">
              <el-input v-model="form.courseName" placeholder="请输入课程名称" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="学分" prop="credit">
              <el-input-number v-model="form.credit" :min="0" :max="10" :precision="1" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="学时" prop="hours">
              <el-input-number v-model="form.hours" :min="0" :max="200" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="课程类型" prop="courseType">
              <el-select v-model="form.courseType" placeholder="请选择" style="width: 100%">
                <el-option label="必修课" :value="1" />
                <el-option label="选修课" :value="2" />
                <el-option label="公选课" :value="3" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="授课教师">
              <el-select v-model="form.teacherId" placeholder="请选择" clearable style="width: 100%">
                <el-option v-for="t in teacherList" :key="t.id" :label="t.name" :value="t.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="开课院系">
              <el-input v-model="form.department" placeholder="请输入院系" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="学期">
              <el-input v-model="form.semester" placeholder="如：2024-2025-1" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="最大人数">
              <el-input-number v-model="form.maxStudents" :min="1" :max="500" style="width: 100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="课程描述">
          <el-input v-model="form.description" type="textarea" :rows="3" placeholder="请输入课程描述" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import { courseApi } from '@/api/course'
import { teacherApi } from '@/api/teacher'
import type { Course, Teacher } from '@/types'

const loading = ref(false)
const submitLoading = ref(false)
const tableData = ref<Course[]>([])
const teacherList = ref<Teacher[]>([])
const total = ref(0)
const dialogVisible = ref(false)
const formRef = ref<FormInstance>()

const queryParams = reactive({ page: 1, size: 10, keyword: '', courseType: undefined as number | undefined })
const form = reactive<Partial<Course>>({
  id: undefined, courseCode: '', courseName: '', credit: 2, hours: 32,
  courseType: 1, teacherId: undefined, department: '', semester: '2024-2025-1',
  maxStudents: 60, description: '', status: 1
})

const rules: FormRules = {
  courseCode: [{ required: true, message: '请输入课程编号', trigger: 'blur' }],
  courseName: [{ required: true, message: '请输入课程名称', trigger: 'blur' }]
}

const fetchData = async () => {
  loading.value = true
  try {
    const res = await courseApi.getPage(queryParams)
    tableData.value = res.data.records
    total.value = res.data.total
  } finally { loading.value = false }
}

const fetchTeachers = async () => {
  const res = await teacherApi.getAll()
  teacherList.value = res.data
}

const handleSearch = () => { queryParams.page = 1; fetchData() }
const resetQuery = () => { queryParams.keyword = ''; queryParams.courseType = undefined; handleSearch() }

const resetForm = () => {
  Object.assign(form, {
    id: undefined, courseCode: '', courseName: '', credit: 2, hours: 32,
    courseType: 1, teacherId: undefined, department: '', semester: '2024-2025-1',
    maxStudents: 60, description: '', status: 1
  })
}

const handleAdd = () => { resetForm(); dialogVisible.value = true }
const handleEdit = (row: Course) => { resetForm(); Object.assign(form, row); dialogVisible.value = true }

const handleSubmit = async () => {
  const valid = await formRef.value?.validate()
  if (!valid) return
  submitLoading.value = true
  try {
    if (form.id) {
      await courseApi.update(form.id, form)
      ElMessage.success('更新成功')
    } else {
      await courseApi.create(form)
      ElMessage.success('创建成功')
    }
    dialogVisible.value = false
    fetchData()
  } finally { submitLoading.value = false }
}

const handleDelete = (row: Course) => {
  ElMessageBox.confirm(`确定要删除课程"${row.courseName}"吗？`, '提示', { type: 'warning' })
    .then(async () => {
      await courseApi.delete(row.id)
      ElMessage.success('删除成功')
      fetchData()
    })
}

onMounted(() => { fetchData(); fetchTeachers() })
</script>
