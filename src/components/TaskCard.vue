<template>
  <div class="bg-white rounded-lg shadow-md p-4 border-l-4" :class="statusBorderClass">
    <div class="flex justify-between items-start mb-2">
      <h3 class="text-lg font-semibold text-gray-900">{{ task.title }}</h3>
      <div class="flex space-x-2">
        <button
          @click="$emit('edit', task)"
          class="text-blue-600 hover:text-blue-800 p-1 rounded hover:bg-blue-50"
          title="Modifier"
        >
          <Edit class="w-4 h-4" />
        </button>
        <button
          @click="$emit('delete', task.id)"
          class="text-red-600 hover:text-red-800 p-1 rounded hover:bg-red-50"
          title="Supprimer"
        >
          <Trash2 class="w-4 h-4" />
        </button>
      </div>
    </div>

    <p v-if="task.description" class="text-gray-600 mb-3 text-sm">
      {{ task.description }}
    </p>

    <div class="flex justify-between items-center text-sm text-gray-500">
      <span class="capitalize">{{ statusText }}</span>
      <span class="px-2 py-1 rounded-full text-xs font-medium" :class="priorityClass">
        {{ priorityText }}
      </span>
    </div>

    <div v-if="task.due_date" class="mt-2 text-sm text-gray-500">
      Échéance: {{ formatDate(task.due_date) }}
    </div>

    <div class="mt-2 text-xs text-gray-400">
      Créée le: {{ formatDate(task.created_at) }}
    </div>
  </div>
</template>

<script setup>
import { Edit, Trash2 } from 'lucide-vue-next'
import { computed } from 'vue'

const props = defineProps({
  task: {
    type: Object,
    required: true
  }
})

defineEmits(['edit', 'delete'])

const statusText = computed(() => {
  const statusMap = {
    pending: 'en attente',
    in_progress: 'en cours',
    completed: 'terminée'
  }
  return statusMap[props.task.status] || props.task.status
})

const statusBorderClass = computed(() => {
  const classes = {
    pending: 'border-gray-400',
    in_progress: 'border-blue-500',
    completed: 'border-green-500'
  }
  return classes[props.task.status] || 'border-gray-400'
})

const priorityText = computed(() => {
  const priorities = {
    1: 'Basse',
    2: 'Moyenne',
    3: 'Élevée',
    4: 'Urgente',
    5: 'Critique'
  }
  return priorities[props.task.priority] || 'Moyenne'
})

const priorityClass = computed(() => {
  const classes = {
    1: 'bg-gray-100 text-gray-800',
    2: 'bg-blue-100 text-blue-800',
    3: 'bg-yellow-100 text-yellow-800',
    4: 'bg-orange-100 text-orange-800',
    5: 'bg-red-100 text-red-800'
  }
  return classes[props.task.priority] || 'bg-blue-100 text-blue-800'
})

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}
</script>