<!-- src/components/HabitForm.vue -->
<script setup>
import { ref } from 'vue'
import { useHabitStore } from '@/stores/habitStore'

const habitStore = useHabitStore()
const { addHabit } = habitStore

const newHabitName = ref('')

function handleSubmit() {
  const trimmed = newHabitName.value.trim()
  if (!trimmed) return
  addHabit(trimmed)
  newHabitName.value = ''
}
</script>

<template>
  <div class="habit-form">
    <h2>Add a Habit</h2>
    <div class="form-row">
      <input
        v-model="newHabitName"
        type="text"
        placeholder="e.g. Drink 8 glasses of water"
        @keyup.enter="handleSubmit"
      />
      <button @click="handleSubmit">Add</button>
    </div>
  </div>
</template>

<style scoped>
.habit-form {
  margin-bottom: 24px;
}
.habit-form h2 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 10px;
  color: #1e293b;
}
.form-row {
  display: flex;
  gap: 8px;
}
.form-row input {
  flex: 1;
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 14px;
}
.form-row button {
  padding: 8px 18px;
  background: #7c6af7;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
}
.form-row button:hover {
  background: #6a58e0;
}
</style>
