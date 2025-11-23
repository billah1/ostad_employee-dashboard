<template>
  <!-- Improved table with better responsive behavior and visual hierarchy -->
  <a-table 
    :columns="columns" 
    :data-source="employees"
    :pagination="{ pageSize: 10, showSizeChanger: true, showTotal: (total) => `Total: ${total} employees` }"
    row-key="id"
    :scroll="isMobile ? { x: true } : {}"
    class="employee-table"
  >
    <!-- Enhanced status display with color-coded badges -->
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'status'">
        <a-tag :color="getStatusColor(record.status)" class="px-3 py-1 text-sm font-medium">
          {{ record.status }}
        </a-tag>
      </template>

      <!-- Improved performance visualization with medium-sized circular progress and compact layout -->
      <template v-else-if="column.key === 'performance'">
        <div class="flex items-center gap-2">
          <a-progress 
            :percent="record.performance" 
            :stroke-color="getPerformanceColor(record.performance)"
            :format="(percent) => `${percent}%`"
            :width="50"
            :stroke-width="6"
            type="circle"
          />
          <div class="flex flex-col gap-0">
            <div class="font-semibold text-gray-900 text-xs">{{ getPerformanceLabel(record.performance) }}</div>
            <div class="text-xs text-gray-500">{{ getPerformanceRating(record.performance) }}</div>
          </div>
        </div>
      </template>

      <template v-else-if="column.key === 'action'">
        <a-space size="small">
          <a-button type="link" size="small" @click="$emit('edit', record)" class="text-primary">Edit</a-button>
          <a-button type="link" size="small" @click="$emit('archive', record.id)">Archive</a-button>
          <a-button type="link" danger size="small" @click="$emit('delete', record.id)">Delete</a-button>
        </a-space>
      </template>

      <template v-else-if="column.key === 'joiningDate'">
        {{ new Date(record.joiningDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) }}
      </template>
    </template>
  </a-table>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const props = defineProps({
  employees: Array,
})

defineEmits(['edit', 'archive', 'delete'])

const isMobile = ref(false)

onMounted(() => {
  isMobile.value = window.innerWidth < 768
  window.addEventListener('resize', () => {
    isMobile.value = window.innerWidth < 768
  })
})

const columns = computed(() => {
  if (isMobile.value) {
    return [
      { title: 'Name', dataIndex: 'name', key: 'name', width: 100 },
      { title: 'Department', dataIndex: 'department', key: 'department', width: 100 },
      { title: 'Status', dataIndex: 'status', key: 'status', width: 90 },
      { title: 'Action', key: 'action', width: 100 },
    ]
  }
  
  return [
    { title: 'NAME', dataIndex: 'name', key: 'name', width: 120 },
    { title: 'DEPARTMENT', dataIndex: 'department', key: 'department', width: 110 },
    { title: 'ROLE', dataIndex: 'role', key: 'role', width: 120 },
    { title: 'STATUS', dataIndex: 'status', key: 'status', width: 100 },
    { title: 'JOINING DATE', dataIndex: 'joiningDate', key: 'joiningDate', width: 110 },
    { title: 'PERFORMANCE', dataIndex: 'performance', key: 'performance', width: 180 },
    { title: 'ACTION', key: 'action', width: 160 },
  ]
})

const getStatusColor = (status) => {
  switch(status) {
    case 'Active': return 'green'
    case 'Inactive': return 'default'
    default: return 'default'
  }
}

const getPerformanceColor = (performance) => {
  if (performance >= 85) return '#16a34a'
  if (performance >= 70) return '#0369a1'
  if (performance >= 50) return '#ea580c'
  return '#dc2626'
}

const getPerformanceLabel = (performance) => {
  if (performance >= 85) return 'Excellent'
  if (performance >= 70) return 'Good'
  if (performance >= 50) return 'Fair'
  return 'Poor'
}

const getPerformanceRating = (performance) => {
  if (performance >= 85) return '★★★★★'
  if (performance >= 70) return '★★★★☆'
  if (performance >= 50) return '★★★☆☆'
  return '★★☆☆☆'
}
</script>
