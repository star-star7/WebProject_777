<template>
  <div class="page-container">
    <!-- 工具栏 -->
    <div class="toolbar">
      <el-button type="primary" @click="handleAdd()"><el-icon><Plus /></el-icon>新增菜单</el-button>
      <el-button @click="toggleExpand"><el-icon><Sort /></el-icon>{{ isExpand ? '折叠' : '展开' }}</el-button>
    </div>

    <!-- 数据表格 -->
    <el-table
      ref="tableRef"
      v-loading="loading"
      :data="tableData"
      row-key="id"
      :default-expand-all="isExpand"
      :tree-props="{ children: 'children' }"
      border
    >
      <el-table-column label="菜单名称" prop="menuName" width="180" />
      <el-table-column label="图标" width="80">
        <template #default="{ row }">
          <el-icon v-if="row.icon"><component :is="row.icon" /></el-icon>
        </template>
      </el-table-column>
      <el-table-column label="排序" prop="sortOrder" width="80" />
      <el-table-column label="路由路径" prop="path" width="180" show-overflow-tooltip />
      <el-table-column label="组件路径" prop="component" width="200" show-overflow-tooltip />
      <el-table-column label="类型" width="100">
        <template #default="{ row }">
          <el-tag :type="['', 'primary', 'success', 'info'][row.menuType]" size="small">
            {{ ['', '目录', '菜单', '按钮'][row.menuType] }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="可见" width="80">
        <template #default="{ row }">
          <el-tag :type="row.visible ? 'success' : 'info'" size="small">
            {{ row.visible ? '显示' : '隐藏' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="状态" width="80">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'danger'" size="small">
            {{ row.status === 1 ? '正常' : '停用' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="{ row }">
          <el-button type="primary" link size="small" @click="handleAdd(row.id)">新增</el-button>
          <el-button type="primary" link size="small" @click="handleEdit(row)">编辑</el-button>
          <el-button type="danger" link size="small" @click="handleDelete(row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 新增/编辑对话框 -->
    <el-dialog v-model="dialogVisible" :title="form.id ? '编辑菜单' : '新增菜单'" width="600px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="上级菜单">
              <el-tree-select
                v-model="form.parentId"
                :data="menuOptions"
                :props="{ label: 'menuName', value: 'id', children: 'children' }"
                check-strictly
                clearable
                placeholder="选择上级菜单"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="菜单类型" prop="menuType">
              <el-radio-group v-model="form.menuType">
                <el-radio :label="1">目录</el-radio>
                <el-radio :label="2">菜单</el-radio>
                <el-radio :label="3">按钮</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="菜单名称" prop="menuName">
              <el-input v-model="form.menuName" placeholder="请输入菜单名称" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="图标">
              <el-input v-model="form.icon" placeholder="如：House, User" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20" v-if="form.menuType !== 3">
          <el-col :span="12">
            <el-form-item label="路由路径" prop="path">
              <el-input v-model="form.path" placeholder="如：/system/user" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="组件路径">
              <el-input v-model="form.component" placeholder="如：system/User" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="排序">
              <el-input-number v-model="form.sortOrder" :min="0" style="width: 100%" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="权限标识" v-if="form.menuType === 3">
              <el-input v-model="form.permission" placeholder="如：system:user:add" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row :gutter="20">
          <el-col :span="12">
            <el-form-item label="是否可见">
              <el-radio-group v-model="form.visible">
                <el-radio :label="true">显示</el-radio>
                <el-radio :label="false">隐藏</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="状态">
              <el-radio-group v-model="form.status">
                <el-radio :label="1">正常</el-radio>
                <el-radio :label="0">停用</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, computed } from 'vue'
import { ElMessage, ElMessageBox, type FormInstance, type FormRules } from 'element-plus'
import { menuApi } from '@/api/menu'
import type { MenuItem } from '@/types'

const loading = ref(false)
const submitLoading = ref(false)
const tableData = ref<MenuItem[]>([])
const isExpand = ref(true)
const dialogVisible = ref(false)
const formRef = ref<FormInstance>()
const tableRef = ref()

const form = reactive<Partial<MenuItem>>({
  id: undefined, menuName: '', parentId: 0, path: '', component: '',
  icon: '', sortOrder: 0, menuType: 2, permission: '', visible: true, status: 1
})

const rules: FormRules = {
  menuName: [{ required: true, message: '请输入菜单名称', trigger: 'blur' }],
  menuType: [{ required: true, message: '请选择菜单类型', trigger: 'change' }]
}

const menuOptions = computed(() => {
  return [{ id: 0, menuName: '顶级菜单', children: tableData.value }]
})

const fetchData = async () => {
  loading.value = true
  try {
    const res = await menuApi.getMenuTree()
    tableData.value = res.data
  } finally { loading.value = false }
}

const toggleExpand = () => {
  isExpand.value = !isExpand.value
  toggleRowExpansion(tableData.value, isExpand.value)
}

const toggleRowExpansion = (data: MenuItem[], expand: boolean) => {
  data.forEach(item => {
    tableRef.value?.toggleRowExpansion(item, expand)
    if (item.children?.length) {
      toggleRowExpansion(item.children, expand)
    }
  })
}

const resetForm = () => {
  Object.assign(form, {
    id: undefined, menuName: '', parentId: 0, path: '', component: '',
    icon: '', sortOrder: 0, menuType: 2, permission: '', visible: true, status: 1
  })
}

const handleAdd = (parentId?: number) => {
  resetForm()
  if (parentId) form.parentId = parentId
  dialogVisible.value = true
}

const handleEdit = (row: MenuItem) => {
  resetForm()
  Object.assign(form, row)
  dialogVisible.value = true
}

const handleSubmit = async () => {
  const valid = await formRef.value?.validate()
  if (!valid) return
  submitLoading.value = true
  try {
    if (form.id) {
      await menuApi.updateMenu(form.id, form)
      ElMessage.success('更新成功')
    } else {
      await menuApi.createMenu(form)
      ElMessage.success('创建成功')
    }
    dialogVisible.value = false
    fetchData()
  } finally { submitLoading.value = false }
}

const handleDelete = (row: MenuItem) => {
  ElMessageBox.confirm(`确定要删除菜单"${row.menuName}"吗？`, '提示', { type: 'warning' })
    .then(async () => {
      await menuApi.deleteMenu(row.id)
      ElMessage.success('删除成功')
      fetchData()
    })
}

onMounted(() => fetchData())
</script>
