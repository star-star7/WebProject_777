<template>
  <div class="page-container">
    <!-- 搜索区域 -->
    <div class="search-form">
      <el-form :inline="true" :model="queryParams">
        <el-form-item label="关键词">
          <el-input v-model="queryParams.keyword" placeholder="班级名称/编号" clearable @keyup.enter="handleSearch" />
        </el-form-item>
        <el-form-item label="年级">
          <el-input v-model="queryParams.grade" placeholder="年级" clearable />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch"><el-icon><Search /></el-icon>搜索</el-button>
          <el-button @click="resetQuery"><el-icon><Refresh /></el-icon>重置</el-button>
        </el-form-item>
      </el-form>
    </div>

    <!-- 工具栏 -->
    <div class="toolbar">
      <el-button type="primary" @click="handleAdd"><el-icon><Plus /></el-icon>新增班级</el-button>
    </div>

    <!-- 数据表格 -->
    <el-table v-loading="loading" :data="tableData" stripe border>
      <el-table-column label="班级编号" prop="classCode" width="120" />
      <el-table-column label="班级名称" prop="className" width="150" />
      <el-table-column label="年级" prop="grade" width="100" />
      <el-table-column label="专业" prop="major" width="150" />
      <el-table-column label="院系" prop="department" width="150" />
      <el-table-column label="班主任" prop="headTeacherName" width="100" />
      <el-table-column label="学生人数" prop="studentCount" width="100" />
      <el-table-column label="状态" width="80">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'info'" size="small">
            {{ row.status === 1 ? '正常' : '已毕业' }}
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
    <el-dialog v-model="dialogVisible" :title="form.id ? '编辑班级' : '新增班级'" width="600px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="班级编号" prop="classCode">
              <el-input v-model="form.classCode" placeholder="如：SE2401" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="班级名称" prop="className">
              <el-input v-model="form.className" placeholder="如：软件工程2401班" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="年级" prop="grade">
              <el-input v-model="form.grade" placeholder="如：2024级" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="专业" prop="major">
              <el-input v-model="form.major" placeholder="请输入专业" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="院系" prop="department">
              <el-input v-model="form.department" placeholder="请输入院系" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="班主任">
              <el-select v-model="form.headTeacherId" placeholder="请选择" clearable style="width: 100%">
                <el-option v-for="t in teacherList" :key="t.id" :label="t.name" :value="t.id" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="描述">
          <el-input v-model="form.description" type="textarea" :rows="2" placeholder="请输入描述" />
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
import { clazzApi } from '@/api/clazz'
import { teacherApi } from '@/api/teacher'
import type { Clazz, Teacher } from '@/types'

const loading = ref(false)
const submitLoading = ref(false)
const tableData = ref<Clazz[]>([])
const teacherList = ref<Teacher[]>([])
const total = ref(0)
const dialogVisible = ref(false)
const formRef = ref<FormInstance>()

const queryParams = reactive({ page: 1, size: 10, keyword: '', grade: '' })
const form = reactive<Partial<Clazz>>({
  id: undefined, classCode: '', className: '', grade: '', major: '',
  department: '', headTeacherId: undefined, description: '', status: 1
})

const rules: FormRules = {
  classCode: [{ required: true, message: '请输入班级编号', trigger: 'blur' }],
  className: [{ required: true, message: '请输入班级名称', trigger: 'blur' }]
}

const fetchData = async () => {
  loading.value = true
  try {
    const res = await clazzApi.getPage(queryParams)
    tableData.value = res.data.records
    total.value = res.data.total
  } finally { loading.value = false }
}

const fetchTeachers = async () => {
  const res = await teacherApi.getAll()
  teacherList.value = res.data
}

const handleSearch = () => { queryParams.page = 1; fetchData() }
const resetQuery = () => { queryParams.keyword = ''; queryParams.grade = ''; handleSearch() }

const resetForm = () => {
  Object.assign(form, {
    id: undefined, classCode: '', className: '', grade: '', major: '',
    department: '', headTeacherId: undefined, description: '', status: 1
  })
}

const handleAdd = () => { resetForm(); dialogVisible.value = true }
const handleEdit = (row: Clazz) => { resetForm(); Object.assign(form, row); dialogVisible.value = true }

const handleSubmit = async () => {
  const valid = await formRef.value?.validate()
  if (!valid) return
  submitLoading.value = true
  try {
    if (form.id) {
      await clazzApi.update(form.id, form)
      ElMessage.success('更新成功')
    } else {
      await clazzApi.create(form)
      ElMessage.success('创建成功')
    }
    dialogVisible.value = false
    fetchData()
  } finally { submitLoading.value = false }
}

const handleDelete = (row: Clazz) => {
  ElMessageBox.confirm(`确定要删除班级"${row.className}"吗？`, '提示', { type: 'warning' })
    .then(async () => {
      await clazzApi.delete(row.id)
      ElMessage.success('删除成功')
      fetchData()
    })
}

onMounted(() => { fetchData(); fetchTeachers() })
</script>
