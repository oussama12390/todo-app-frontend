<template>
  <div class="min-h-screen bg-gray-50">
    <header class="bg-white shadow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center py-6">
          <div class="flex items-center space-x-4">
            <button
              @click="$router.back()"
              class="text-gray-600 hover:text-gray-900 p-2 rounded hover:bg-gray-100"
            >
              <ArrowLeft class="w-6 h-6" />
            </button>
            <h1 class="text-3xl font-bold text-gray-900">Notifications</h1>
          </div>
          <button
            v-if="notificationStore.notifications.length > 0"
            @click="notificationStore.clearNotifications()"
            class="text-gray-600 hover:text-gray-900 px-3 py-1 rounded hover:bg-gray-100"
          >
            Tout effacer
          </button>
        </div>
      </div>
    </header>

    <main class="max-w-2xl mx-auto py-6 sm:px-6 lg:px-8">
      <div v-if="notificationStore.notifications.length === 0" class="text-center py-12">
        <Bell class="mx-auto h-12 w-12 text-gray-400" />
        <h3 class="mt-2 text-sm font-medium text-gray-900">Aucune notification</h3>
        <p class="mt-1 text-sm text-gray-500">
          Vous serez notifié lorsqu'une nouvelle tâche sera créée.
        </p>
      </div>

      <div v-else class="space-y-4">
        <div
          v-for="notification in notificationStore.notifications"
          :key="notification.id"
          class="bg-white rounded-lg shadow-md p-4 border-l-4 border-green-500"
        >
          <div class="flex justify-between items-start">
            <div class="flex-1">
              <div class="flex items-start space-x-3">
                <div class="flex-shrink-0">
                  <div class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle class="w-4 h-4 text-green-600" />
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-medium text-gray-900">{{ notification.message }}</p>
                  <p class="text-xs text-gray-500 mt-1">
                    {{ formatDate(notification.timestamp) }}
                  </p>
                </div>
              </div>
            </div>
            <button
              @click="notificationStore.removeNotification(notification.id)"
              class="text-gray-400 hover:text-gray-600 p-1 rounded hover:bg-gray-100 ml-4"
            >
              <X class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { Bell, ArrowLeft, X, CheckCircle } from 'lucide-vue-next'
import { useNotificationStore } from '@/stores/notifications'

const notificationStore = useNotificationStore()

const formatDate = (date) => {
  return new Date(date).toLocaleString('fr-FR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>