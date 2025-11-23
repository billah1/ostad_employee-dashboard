<template>
  <!-- Improved card layout with better spacing and visual hierarchy -->
  <a-row :gutter="[24, 24]">
    <a-col :xs="24" :sm="12" :md="8" v-for="employee in employees" :key="employee.id">
      <a-card class="h-full hover:shadow-lg transition-all duration-200">
        <template #title>
          <div class="space-y-1">
            <div class="font-bold text-lg text-gray-900">{{ employee.name }}</div>
            <div class="text-sm text-gray-600">{{ employee.role }}</div>
          </div>
        </template>

        <!-- Enhanced descriptions with better styling and spacing -->
        <div class="space-y-4 mb-6">
          <div>
            <div class="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">Department</div>
            <div class="text-gray-900">{{ employee.department }}</div>
          </div>
          <div>
            <div class="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1">Joining Date</div>
            <div class="text-gray-900">{{ new Date(employee.joiningDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }) }}</div>
          </div>
        </div>

        <!-- Improved status badge with better visual distinction -->
        <div class="mb-6 pb-6 border-b border-gray-200">
          <div class="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-2">Status</div>
          <a-tag :color="getStatusColor(employee.status)" class="px-3 py-1 text-sm font-medium">
            {{ employee.status }}
          </a-tag>
        </div>

        <!-- Enhanced performance section with circular progress and better visual hierarchy -->
        <div class="mb-6 bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-lg border border-blue-100">
          <div class="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-4">Performance</div>
          <!-- Replaced large progress bar with small circular progress indicators -->
          <div class="flex items-center gap-4">
            <div class="relative flex-shrink-0" style="width: 48px; height: 48px;">
              <svg class="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#e5e7eb" stroke-width="3" />
                <circle 
                  cx="18" 
                  cy="18" 
                  r="15.915" 
                  fill="none" 
                  :stroke="getPerformanceColor(employee.performance)" 
                  stroke-width="3"
                  stroke-dasharray="100"
                  :stroke-dashoffset="100 - employee.performance"
                  class="transition-all duration-300"
                />
              </svg>
              <div class="absolute inset-0 flex items-center justify-center">
                <span class="text-xs font-bold" :style="{ color: getPerformanceColor(employee.performance) }">
                  {{ employee.performance }}%
                </span>
              </div>
            </div>
            <div class="flex-1">
              <span class="text-sm font-semibold" :style="{ color: getPerformanceColor(employee.performance) }">
                {{ getPerformanceLabel(employee.performance) }}
              </span>
              <div class="text-xs text-gray-600 mt-1">{{ getPerformanceRating(employee.performance) }}</div>
            </div>
          </div>
        </div>

        <template #actions>
          <a-button type="text" size="small" @click="$emit('edit', employee)" class="text-primary">Edit</a-button>
          <a-button type="text" size="small" @click="$emit('archive', employee.id)">Archive</a-button>
          <a-button type="text" size="small" danger @click="$emit('delete', employee.id)">Delete</a-button>
        </template>
      </a-card>
    </a-col>
  </a-row>
</template>

<script setup>
defineProps({
  employees: Array,
})

defineEmits(['edit', 'archive', 'delete'])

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
