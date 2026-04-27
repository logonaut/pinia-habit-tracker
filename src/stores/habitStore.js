// src/stores/habitStore.js
import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useHabitStore = defineStore('habits', () => {
  // ── State ──────────────────────────────────────────────────
  const habits = ref([])

  // ── Getters ────────────────────────────────────────────────
  const completedCount = computed(() => habits.value.filter((h) => h.completed).length)

  const completionRate = computed(() => {
    if (habits.value.length === 0) return 0
    return Math.round((completedCount.value / habits.value.length) * 100)
  })

  // ── Actions ────────────────────────────────────────────────
  function addHabit(name) {
    habits.value.push({
      id: Date.now(),
      name: name.trim(),
      completed: false,
    })
  }

  function toggleHabit(id) {
    const habit = habits.value.find((h) => h.id === id)
    if (habit) habit.completed = !habit.completed
  }

  function removeHabit(id) {
    habits.value = habits.value.filter((h) => h.id !== id)
  }

  return {
    habits,
    completedCount,
    completionRate,
    addHabit,
    toggleHabit,
    removeHabit,
  }
})
