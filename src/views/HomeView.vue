<!-- src/views/HomeView.vue -->
<script setup>
import HabitForm from '@/components/HabitForm.vue'
import HabitList from '@/components/HabitList.vue'
import HabitStats from '@/components/HabitStats.vue'
</script>

<template>
  <main class="container">
    <h1>Daily Habit Tracker</h1>
    <HabitStats />
    <HabitForm />
    <HabitList />
  </main>
</template>

<style scoped>
.container {
  max-width: 600px;
  margin: 40px auto;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}
h1 {
  font-size: 24px;
  font-weight: 800;
  margin-bottom: 24px;
  color: #1e293b;
}
</style>
