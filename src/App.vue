<template>
  <a-layout class="min-h-screen bg-white">
    <!-- Replaced custom header with Ant Design Layout Header -->
    <a-layout-header class="flex items-center justify-between px-6 bg-white border-b border-gray-200 shadow-sm">
      <div class="flex-1">
        <h1 class="text-2xl font-semibold text-gray-900">Employee Directory</h1>
        <p class="text-sm text-gray-600">Manage and organize your workforce</p>
      </div>
      <a-button type="primary" @click="toggleForm" class="flex items-center gap-2">
        <PlusOutlined />
        Add Employee
      </a-button>
    </a-layout-header>

    <a-layout-content class="px-6 py-8">
      <div class="max-w-7xl mx-auto">
        <!-- Replaced custom form container with Ant Design Card -->
        <a-card v-if="showForm" class="mb-8" :bordered="true">
          <template #title>
            {{ editingEmployee ? 'Edit Employee Details' : 'Add New Employee' }}
          </template>
          <EmployeeForm 
            :employee="editingEmployee" 
            @submit="editingEmployee ? handleUpdateEmployee : handleAddEmployee"
            @cancel="closeForm"
          />
        </a-card>

        <!-- Made filter card sticky so it stays fixed at top when scrolling -->
        <a-card class="mb-8 sticky top-0 z-50 bg-white" :bordered="true">
          <a-row :gutter="[16, 16]" align="middle" wrap>
            <!-- Search field - full width on mobile, 8 columns on lg screens -->
            <a-col :xs="24" :sm="24" :md="12" :lg="8">
              <a-input-search 
                v-model:value="searchTerm" 
                placeholder="Search by name, department, or role..."
                @search="onSearch"
                style="width: 100%;"
              />
            </a-col>

            <!-- Department field - full width on mobile, 12 on md, 4 on lg -->
            <a-col :xs="24" :sm="12" :md="12" :lg="4">
              <a-select 
                v-model:value="departmentFilter" 
                placeholder="All Departments"
                :options="departmentOptions"
                style="width: 100%;"
              />
            </a-col>

            <!-- Status field - full width on mobile, 12 on md, 4 on lg -->
            <a-col :xs="24" :sm="12" :md="12" :lg="4">
              <a-select 
                v-model:value="statusFilter" 
                placeholder="All Status"
                :options="statusOptions"
                style="width: 100%;"
              />
            </a-col>

            <!-- View toggle buttons - full width on mobile, half width on sm, equal on lg -->
            <a-col :xs="24" :sm="12" :md="12" :lg="4">
              <div class="flex gap-2 w-full">
                <a-button 
                  :type="viewMode === 'table' ? 'primary' : 'default'"
                  @click="viewMode = 'table'"
                  class="flex-1"
                  disabled
                >
                  Table
                </a-button>
                <a-button 
                  :type="viewMode === 'card' ? 'primary' : 'default'"
                  @click="viewMode = 'card'"
                  class="flex-1"
                >
                  Card
                </a-button>
              </div>
            </a-col>

            <!-- Archived toggle - full width on mobile, full width on all screens -->
            <a-col :xs="24">
              <a-button 
                :type="showArchived ? 'primary' : 'default'"
                @click="showArchived = !showArchived"
                class="w-full"
              >
                {{ showArchived ? 'Showing Archived' : 'Show Archived' }}
              </a-button>
            </a-col>
          </a-row>

          <a-divider class="my-4" />
          <div class="text-sm text-gray-600">
            {{ filteredEmployees.length }} of {{ employees.length }} employee{{ employees.length !== 1 ? 's' : '' }}
          </div>
        </a-card>

        <!-- Empty state using Ant Design Empty component -->
        <a-empty v-if="filteredEmployees.length === 0" description="No employees found" class="py-12" />

        <!-- Use Ant Design Table component -->
        <EmployeeTable 
          v-if="viewMode === 'table' && filteredEmployees.length > 0"
          :employees="filteredEmployees"
          @edit="editEmployee"
          @archive="handleArchiveEmployee"
          @delete="handleDeleteEmployee"
        />

        <!-- Card View -->
        <EmployeeCards 
          v-if="viewMode === 'card' && filteredEmployees.length > 0"
          :employees="filteredEmployees"
          @edit="editEmployee"
          @archive="handleArchiveEmployee"
          @delete="handleDeleteEmployee"
        />
      </div>
    </a-layout-content>
  </a-layout>
</template>

<script setup>
import { ref, computed } from 'vue'
import { PlusOutlined } from '@ant-design/icons-vue'
import EmployeeForm from './components/EmployeeForm.vue'
import EmployeeTable from './components/EmployeeTable.vue'
import EmployeeCards from './components/EmployeeCards.vue'

const employees = ref([
  {
    id: '1',
    name: 'John Doe',
    department: 'HR',
    role: 'Manager',
    status: 'Active',
    joiningDate: '2023-01-10',
    performance: 85,
    archived: false,
  },
  {
    id: '2',
    name: 'Jane Smith',
    department: 'Engineering',
    role: 'Senior Developer',
    status: 'Active',
    joiningDate: '2022-05-15',
    performance: 92,
    archived: false,
  },
  {
    id: '3',
    name: 'Bob Johnson',
    department: 'Sales',
    role: 'Developer',
    status: 'Active',
    joiningDate: '2022-05-16',
    performance: 78,
    archived: false,
  },
])

const showForm = ref(false)
const editingEmployee = ref(null)
const searchTerm = ref('')
const departmentFilter = ref(undefined)
const statusFilter = ref(undefined)
const showArchived = ref(false)
const viewMode = ref('table')

const departmentOptions = computed(() => {
  const depts = [...new Set(employees.value.map(emp => emp.department))]
  return [
    { label: 'All Departments', value: undefined },
    ...depts.map(dept => ({ label: dept, value: dept }))
  ]
})

const statusOptions = [
  { label: 'All Status', value: undefined },
  { label: 'Active', value: 'Active' },
  { label: 'Inactive', value: 'Inactive' }
]

const filteredEmployees = computed(() => {
  return employees.value.filter(emp => {
    if (!showArchived.value && emp.archived) return false
    if (showArchived.value && !emp.archived) return false

    const searchLower = searchTerm.value.toLowerCase()
    const matchesSearch = 
      emp.name.toLowerCase().includes(searchLower) ||
      emp.department.toLowerCase().includes(searchLower) ||
      emp.role.toLowerCase().includes(searchLower)

    if (!matchesSearch) return false

    if (departmentFilter.value && emp.department !== departmentFilter.value) return false
    if (statusFilter.value && emp.status !== statusFilter.value) return false

    return true
  })
})

const toggleForm = () => {
  editingEmployee.value = null
  showForm.value = !showForm.value
}

const closeForm = () => {
  showForm.value = false
  editingEmployee.value = null
}

const editEmployee = (emp) => {
  editingEmployee.value = emp
  showForm.value = true
}

const handleAddEmployee = (data) => {
  employees.value.push({
    ...data,
    id: Date.now().toString(),
    archived: false,
  })
  closeForm()
}

const handleUpdateEmployee = (data) => {
  const index = employees.value.findIndex(emp => emp.id === editingEmployee.value.id)
  if (index !== -1) {
    employees.value[index] = { ...employees.value[index], ...data }
  }
  closeForm()
}

const handleArchiveEmployee = (id) => {
  const emp = employees.value.find(e => e.id === id)
  if (emp) emp.archived = !emp.archived
}

const handleDeleteEmployee = (id) => {
  employees.value = employees.value.filter(emp => emp.id !== id)
}

const onSearch = () => {
  // Search is already handled by computed property
}
</script>
