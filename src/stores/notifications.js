import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useNotificationStore = defineStore('notifications', () => {
  const notifications = ref([])

  const addNotification = (notification) => {
    notifications.value.unshift({
      id: Date.now(),
      ...notification,
      timestamp: new Date()
    })
  }

  const removeNotification = (id) => {
    notifications.value = notifications.value.filter(notif => notif.id !== id)
  }

  const clearNotifications = () => {
    notifications.value = []
  }

  return {
    notifications,
    addNotification,
    removeNotification,
    clearNotifications
  }
})