<!-- src/components/HabitStats.vue -->
<script setup>
import { storeToRefs } from 'pinia'
import { useHabitStore } from '@/stores/habitStore'

const habitStore = useHabitStore()
const { habits, completedCount, completionRate } = storeToRefs(habitStore)
</script>

<template>
  <div class="habit-stats">
    <h2>Stats</h2>
    <div class="stats-grid">
      <div class="stat-card">
        <p class="stat-label">Total</p>
        <p class="stat-value">{{ habits.length }}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Completed</p>
        <p class="stat-value">{{ completedCount }}</p>
      </div>
      <div class="stat-card">
        <p class="stat-label">Completion Rate</p>
        <p class="stat-value">{{ completionRate }}%</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.habit-stats {
  margin-bottom: 24px;
}
.habit-stats h2 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 10px;
  color: #1e293b;
}
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
.stat-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 14px;
  text-align: center;
}
.stat-label {
  font-size: 12px;
  color: #374151;
  margin-bottom: 4px;
}
.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #1e293b;
}
</style>
