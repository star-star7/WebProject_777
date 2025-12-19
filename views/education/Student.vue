<template>
  <div class="page-container">
    <!-- 搜索区域 -->
    <div class="search-form">
      <el-form :inline="true" :model="queryParams">
        <el-form-item label="关键词">
          <el-input v-model="queryParams.keyword" placeholder="学号/姓名" clearable @keyup.enter="handleSearch" />
        </el-form-item>
        <el-form-item label="班级">
          <el-select v-model="queryParams.classId" placeholder="请选择" clearable>
            <el-option v-for="item in classList" :key="item.id" :label="item.className" :value="item.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="queryParams.status" placeholder="请选择" clearable>
            <el-option label="在读" :value="1" />
            <el-option label="休学" :value="2" />
            <el-option label="退学" :value="3" />
            <el-option label="毕业" :value="4" />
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
      <div>
        <el-button type="primary" @click="handleAdd"><el-icon><Plus /></el-icon>新增学生</el-button>
        <el-button type="danger" :disabled="!selectedIds.length" @click="handleBatchDelete">
          <el-icon><Delete /></el-icon>批量删除
        </el-button>
      </div>
    </div>

    <!-- 数据表格 -->
    <el-table
      v-loading="loading"
      :data="tableData"
      @selection-change="handleSelectionChange"
      stripe
      border
    >
      <el-table-column type="selection" width="50" />
      <el-table-column label="学号" prop="studentNo" width="120" />
      <el-table-column label="姓名" prop="name" width="100" />
      <el-table-column label="性别" width="80">
        <template #default="{ row }">
          <el-tag :type="row.gender === 1 ? 'primary' : 'danger'" size="small">
            {{ row.gender === 1 ? '男' : row.gender === 2 ? '女' : '未知' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="班级" prop="className" width="150" />
      <el-table-column label="手机号" prop="phone" width="130" />
      <el-table-column label="邮箱" prop="email" min-width="180" show-overflow-tooltip />
      <el-table-column label="状态" width="80">
        <template #default="{ row }">
          <el-tag :type="getStatusType(row.status)" size="small">
            {{ getStatusText(row.status) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="入学日期" prop="enrollmentDate" width="110" />
      <el-table-column label="操作" width="180" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" link size="small" @click="handleView(row)">查看</el-button>
          <el-button type="primary" link size="small" @click="handleEdit(row)">编辑</el-button>
          <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页 -->
    <el-pagination
      class="mt-md"
      v-model:current-page="queryParams.page"
      v-model:page-size="queryParams.size"
      :page-sizes="[10, 20, 50, 100]"
      :total="total"
      layout="total, sizes, prev, pager, next, jumper"
      @size-change="fetchData"
      @current-change="fetchData"
    />

    <!-- 新增/编辑对话框 -->
    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="700px" destroy-on-close>
      <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="学号" prop="studentNo">
              <el-input v-model="form.studentNo" placeholder="请输入学号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="姓名" prop="name">
              <el-input v-model="form.name" placeholder="请输入姓名" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="性别" prop="gender">
              <el-radio-group v-model="form.gender">
                <el-radio :label="1">男</el-radio>
                <el-radio :label="2">女</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="出生日期" prop="birthDate">
              <el-date-picker v-model="form.birthDate" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="班级" prop="classId">
              <el-select v-model="form.classId" placeholder="请选择班级" style="width: 100%">
                <el-option v-for="item in classList" :key="item.id" :label="item.className" :value="item.id" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="入学日期" prop="enrollmentDate">
              <el-date-picker v-model="form.enrollmentDate" type="date" placeholder="选择日期" value-format="YYYY-MM-DD" style="width: 100%" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="手机号" prop="phone">
              <el-input v-model="form.phone" placeholder="请输入手机号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="邮箱" prop="email">
              <el-input v-model="form.email" placeholder="请输入邮箱" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="身份证号" prop="idCard">
              <el-input v-model="form.idCard" placeholder="请输入身份证号" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态" prop="status">
              <el-select v-model="form.status" placeholder="请选择" style="width: 100%">
                <el-option label="在读" :value="1" />
                <el-option label="休学" :value="2" />
                <el-option label="退学" :value="3" />
                <el-option label="毕业" :value="4" />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="家庭住址" prop="address">
          <el-input v-model="form.address" placeholder="请输入地址" />
        </el-form-item>
        <el-form-item label="备注" prop="remark">
          <el-input v-model="form.remark" type="textarea" :rows="2" placeholder="请输入备注" />
        </el-form-item>
        <el-form-item v-if="!form.id" label="创建账号">
          <el-checkbox v-model="form.createAccount">同时创建登录账号（默认密码123456）</el-checkbox>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>

    <!-- 查看对话框 -->
    <el-dialog v-model="viewDialogVisible" title="学生详情" width="600px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="学号">{{ viewData.studentNo }}</el-descriptions-item>
        <el-descriptions-item label="姓名">{{ viewData.name }}</el-descriptions-item>
        <el-descriptions-item label="性别">{{ viewData.gender === 1 ? '男' : '女' }}</el-descriptions-item>
        <el-descriptions-item label="出生日期">{{ viewData.birthDate }}</el-descriptions-item>
        <el-descriptions-item label="身份证号">{{ viewData.idCard }}</el-descriptions-item>
        <el-descriptions-item label="班级">{{ viewData.className }}</el-descriptions-item>
        <el-descriptions-item label="手机号">{{ viewData.phone }}</el-descriptions-item>
        <el-descriptions-item label="邮箱">{{ viewData.email }}</el-descriptions-item>
        <el-descriptions-item label="入学日期">{{ viewData.enrollmentDate }}</el-descriptions-item>
        <el-descriptions-item label="状态">{{ getStatusText(viewData.status) }}</el-descriptions-item>
        <el-descriptions-item label="家庭住址" :span="2">{{ viewData.address }}</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ viewData.remark }}</el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import { studentApi } from '@/api/student'
import { clazzApi } from '@/api/clazz'
import type { Student, Clazz } from '@/types'

const loading = ref(false)
const submitLoading = ref(false)
const tableData = ref<Student[]>([])
const classList = ref<Clazz[]>([])
const total = ref(0)
const selectedIds = ref<number[]>([])

const queryParams = reactive({
  page: 1,
  size: 10,
  keyword: '',
  classId: undefined as number | undefined,
  status: undefined as number | undefined
})

const dialogVisible = ref(false)
const viewDialogVisible = ref(false)
const formRef = ref<FormInstance>()

const form = reactive<Partial<Student> & { createAccount?: boolean }>({
  id: undefined,
  studentNo: '',
  name: '',
  gender: 1,
  birthDate: '',
  idCard: '',
  phone: '',
  email: '',
  address: '',
  classId: undefined,
  enrollmentDate: '',
  status: 1,
  remark: '',
  createAccount: true
})

const viewData = ref<Partial<Student>>({})

const dialogTitle = computed(() => form.id ? '编辑学生' : '新增学生')

const rules: FormRules = {
  studentNo: [{ required: true, message: '请输入学号', trigger: 'blur' }],
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  classId: [{ required: true, message: '请选择班级', trigger: 'change' }]
}

const getStatusText = (status: number) => {
  const map: Record<number, string> = { 1: '在读', 2: '休学', 3: '退学', 4: '毕业' }
  return map[status] || '未知'
}

const getStatusType = (status: number) => {
  const map: Record<number, string> = { 1: 'success', 2: 'warning', 3: 'danger', 4: 'info' }
  return map[status] || 'info'
}

const fetchData = async () => {
  loading.value = true
  try {
    const res = await studentApi.getPage(queryParams)
    tableData.value = res.data.records
    total.value = res.data.total
  } finally {
    loading.value = false
  }
}

const fetchClassList = async () => {
  const res = await clazzApi.getAll()
  classList.value = res.data
}

const handleSearch = () => {
  queryParams.page = 1
  fetchData()
}

const resetQuery = () => {
  queryParams.keyword = ''
  queryParams.classId = undefined
  queryParams.status = undefined
  handleSearch()
}

const handleSelectionChange = (rows: Student[]) => {
  selectedIds.value = rows.map(row => row.id)
}

const resetForm = () => {
  Object.assign(form, {
    id: undefined, studentNo: '', name: '', gender: 1, birthDate: '',
    idCard: '', phone: '', email: '', address: '', classId: undefined,
    enrollmentDate: '', status: 1, remark: '', createAccount: true
  })
}

const handleAdd = () => {
  resetForm()
  dialogVisible.value = true
}

const handleEdit = (row: Student) => {
  resetForm()
  Object.assign(form, row)
  dialogVisible.value = true
}

const handleView = (row: Student) => {
  viewData.value = row
  viewDialogVisible.value = true
}

const handleSubmit = async () => {
  const valid = await formRef.value?.validate()
  if (!valid) return

  submitLoading.value = true
  try {
    if (form.id) {
      await studentApi.update(form.id, form)
      ElMessage.success('更新成功')
    } else {
      await studentApi.create(form)
      ElMessage.success('创建成功')
    }
    dialogVisible.value = false
    fetchData()
  } finally {
    submitLoading.value = false
  }
}

const handleDelete = (row: Student) => {
  ElMessageBox.confirm(`确定要删除学生"${row.name}"吗？`, '提示', { type: 'warning' })
    .then(async () => {
      await studentApi.delete(row.id)
      ElMessage.success('删除成功')
      fetchData()
    })
}

const handleBatchDelete = () => {
  ElMessageBox.confirm(`确定要删除选中的${selectedIds.value.length}条记录吗？`, '提示', { type: 'warning' })
    .then(async () => {
      await studentApi.batchDelete(selectedIds.value)
      ElMessage.success('删除成功')
      fetchData()
    })
}

onMounted(() => {
  fetchData()
  fetchClassList()
})
</script>
