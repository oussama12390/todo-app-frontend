<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white shadow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <h1 class="text-3xl font-bold text-gray-900">Mes Tâches</h1>
          <div class="flex items-center space-x-4">
            <router-link
              to="/notifications"
              class="relative p-2 text-gray-600 hover:text-gray-900"
            >
              <Bell class="w-6 h-6" />
              <span
                v-if="notificationStore.notifications.length > 0"
                class="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center"
              >
                {{ notificationStore.notifications.length }}
              </span>
            </router-link>
            <button
              @click="showTaskForm = true"
              class="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Nouvelle Tâche
            </button>
            <div class="flex items-center space-x-2">
              <span class="text-gray-700">Bonjour, {{ authStore.user?.full_name }}</span>
              <button
                @click="handleLogout"
                class="text-gray-600 hover:text-gray-900 px-3 py-1 rounded hover:bg-gray-100"
              >
                Déconnexion
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>

    <main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <!-- Loading State -->
      <div v-if="taskStore.loading && taskStore.tasks.length === 0" class="text-center py-8">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p class="mt-2 text-gray-600">Chargement des tâches...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="taskStore.error" class="bg-red-50 border border-red-200 rounded-md p-4 mb-6">
        <p class="text-red-800">{{ taskStore.error }}</p>
        <button 
          @click="taskStore.fetchTasks()"
          class="mt-2 text-red-600 hover:text-red-800 text-sm"
        >
          Réessayer
        </button>
      </div>

      <!-- Empty State -->
      <div v-else-if="taskStore.tasks.length === 0" class="text-center py-12">
        <div class="max-w-md mx-auto">
          <ClipboardList class="mx-auto h-12 w-12 text-gray-400" />
          <h3 class="mt-2 text-sm font-medium text-gray-900">Aucune tâche</h3>
          <p class="mt-1 text-sm text-gray-500">
            Commencez par créer votre première tâche.
          </p>
          <div class="mt-6">
            <button
              @click="showTaskForm = true"
              class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <Plus class="w-4 h-4 mr-2" />
              Nouvelle tâche
            </button>
          </div>
        </div>
      </div>

      <!-- Tasks Grid -->
      <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Pending Tasks -->
        <div>
          <h2 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Clock class="w-5 h-5 mr-2 text-gray-400" />
            En attente ({{ taskStore.pendingTasks.length }})
          </h2>
          <div class="space-y-4">
            <TaskCard
              v-for="task in taskStore.pendingTasks"
              :key="task.id"
              :task="task"
              @edit="handleEditTask"
              @delete="handleDeleteTask"
            />
          </div>
        </div>

        <!-- In Progress Tasks -->
        <div>
          <h2 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Play class="w-5 h-5 mr-2 text-blue-500" />
            En cours ({{ taskStore.inProgressTasks.length }})
          </h2>
          <div class="space-y-4">
            <TaskCard
              v-for="task in taskStore.inProgressTasks"
              :key="task.id"
              :task="task"
              @edit="handleEditTask"
              @delete="handleDeleteTask"
            />
          </div>
        </div>

        <!-- Completed Tasks -->
        <div>
          <h2 class="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <CheckCircle class="w-5 h-5 mr-2 text-green-500" />
            Terminées ({{ taskStore.completedTasks.length }})
          </h2>
          <div class="space-y-4">
            <TaskCard
              v-for="task in taskStore.completedTasks"
              :key="task.id"
              :task="task"
              @edit="handleEditTask"
              @delete="handleDeleteTask"
            />
          </div>
        </div>
      </div>
    </main>

    <!-- Task Form Modal -->
    <div
      v-if="showTaskForm"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      @click.self="closeTaskForm"
    >
      <div class="bg-white rounded-lg max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
        <div class="flex justify-between items-center mb-4">
          <h3 class="text-lg font-semibold">
            {{ editingTask ? 'Modifier la tâche' : 'Nouvelle tâche' }}
          </h3>
          <button
            @click="closeTaskForm"
            class="text-gray-400 hover:text-gray-600"
          >
            <X class="w-5 h-5" />
          </button>
        </div>
        <TaskForm
          :task="editingTask"
          :loading="taskStore.loading"
          @submit="handleTaskSubmit"
          @cancel="closeTaskForm"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { Bell, Plus, X, Clock, Play, CheckCircle, ClipboardList } from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth'
import { useTaskStore } from '@/stores/tasks'
import { useNotificationStore } from '@/stores/notifications'
import TaskCard from '@/components/TaskCard.vue'
import TaskForm from '@/components/TaskForm.vue'
import echo from '@/services/echo'

const router = useRouter()
const authStore = useAuthStore()
const taskStore = useTaskStore()
const notificationStore = useNotificationStore()

const showTaskForm = ref(false)
const editingTask = ref(null)

onMounted(async () => {
  await taskStore.fetchTasks()
  setupWebSocket()
})

onUnmounted(() => {
  if (authStore.user?.id) {
    echo.leave(`users.${authStore.user.id}`)
  }
})

const setupWebSocket = () => {
  if (!authStore.user?.id) return

  echo.private(`users.${authStore.user.id}`)
    .listen('TaskCreated', (e) => {
      notificationStore.addNotification({
        message: e.message,
        type: 'success',
        task: e.task
      })
      // Recharger les tâches pour avoir les données fraîches
      taskStore.fetchTasks()
    })
}

const handleTaskSubmit = async (taskData) => {
  try {
    if (editingTask.value) {
      await taskStore.updateTask(editingTask.value.id, taskData)
    } else {
      await taskStore.createTask(taskData)
    }
    closeTaskForm()
  } catch (error) {
    console.error('Error saving task:', error)
  }
}

const handleEditTask = (task) => {
  editingTask.value = task
  showTaskForm.value = true
}

const handleDeleteTask = async (taskId) => {
  if (confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
    try {
      await taskStore.deleteTask(taskId)
    } catch (error) {
      console.error('Error deleting task:', error)
    }
  }
}

const closeTaskForm = () => {
  showTaskForm.value = false
  editingTask.value = null
}

const handleLogout = async () => {
  await authStore.logout()
  router.push('/login')
}
</script>