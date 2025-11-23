<template>
  <a-form layout="vertical" @finish="handleSubmit">
    <a-row :gutter="16">
      <!-- Name -->
      <a-col :xs="24" :sm="12">
        <a-form-item label="Name" name="name" :rules="[{ required: true, message: 'Please enter employee name' }]">
          <a-input v-model:value="formData.name" placeholder="Full name" />
        </a-form-item>
      </a-col>

      <!-- Department -->
      <a-col :xs="24" :sm="12">
        <a-form-item label="Department" name="department" :rules="[{ required: true, message: 'Please select department' }]">
          <a-select v-model:value="formData.department" placeholder="Select department" :options="departmentOptions" />
        </a-form-item>
      </a-col>

      <!-- Role -->
      <a-col :xs="24" :sm="12">
        <a-form-item label="Role" name="role" :rules="[{ required: true, message: 'Please select role' }]">
          <a-select v-model:value="formData.role" placeholder="Select role" :options="roleOptions" />
        </a-form-item>
      </a-col>

      <!-- Status -->
      <a-col :xs="24" :sm="12">
        <a-form-item label="Status" name="status">
          <a-select v-model:value="formData.status" :options="statusOptions" />
        </a-form-item>
      </a-col>

      <!-- Joining Date -->
      <a-col :xs="24" :sm="12">
        <a-form-item label="Joining Date" name="joiningDate" :rules="[{ required: true, message: 'Please select joining date' }]">
          <a-date-picker v-model:value="formData.joiningDate" />
        </a-form-item>
      </a-col>

      <!-- Performance -->
      <a-col :xs="24" :sm="12">
        <a-form-item label="Performance Score" name="performance">
          <div class="flex items-center gap-4">
            <a-slider v-model:value="formData.performance" :min="0" :max="100" :style="{ flex: 1 }" />
            <span class="text-lg font-semibold text-blue-600">{{ formData.performance }}%</span>
          </div>
        </a-form-item>
      </a-col>
    </a-row>

    <a-form-item>
      <a-space>
        <a-button type="primary" html-type="submit">
          {{ employee ? 'Update Employee' : 'Add Employee' }}
        </a-button>
        <a-button @click="$emit('cancel')">Cancel</a-button>
      </a-space>
    </a-form-item>
  </a-form>
</template>

<script setup>
import { ref, watch } from 'vue'
import dayjs from 'dayjs'

const departmentOptions = [
  { label: 'HR', value: 'HR' },
  { label: 'Engineering', value: 'Engineering' },
  { label: 'Sales', value: 'Sales' },
  { label: 'Marketing', value: 'Marketing' },
  { label: 'Operations', value: 'Operations' }
]

const roleOptions = [
  { label: 'Manager', value: 'Manager' },
  { label: 'Senior Developer', value: 'Senior Developer' },
  { label: 'Developer', value: 'Developer' },
  { label: 'Analyst', value: 'Analyst' },
  { label: 'Coordinator', value: 'Coordinator' }
]

const statusOptions = [
  { label: 'Active', value: 'Active' },
  { label: 'Inactive', value: 'Inactive' }
]

const props = defineProps({
  employee: Object,
})

const emit = defineEmits(['submit', 'cancel'])

const formData = ref({
  name: props.employee?.name || '',
  department: props.employee?.department || undefined,
  role: props.employee?.role || undefined,
  status: props.employee?.status || 'Active',
  joiningDate: props.employee?.joiningDate ? dayjs(props.employee.joiningDate) : null,
  performance: props.employee?.performance || 75,
})

const handleSubmit = () => {
  emit('submit', {
    name: formData.value.name,
    department: formData.value.department,
    role: formData.value.role,
    status: formData.value.status,
    joiningDate: formData.value.joiningDate.format('YYYY-MM-DD'),
    performance: formData.value.performance,
  })
}

watch(() => props.employee, (newEmployee) => {
  if (newEmployee) {
    formData.value = {
      name: newEmployee.name,
      department: newEmployee.department,
      role: newEmployee.role,
      status: newEmployee.status,
      joiningDate: dayjs(newEmployee.joiningDate),
      performance: newEmployee.performance,
    }
  }
})
</script>
