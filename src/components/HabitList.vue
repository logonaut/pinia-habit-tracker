<!-- src/components/HabitList.vue -->
<script setup>
import { storeToRefs } from 'pinia'
import { useHabitStore } from '@/stores/habitStore'

const habitStore = useHabitStore()
const { habits } = storeToRefs(habitStore)
const { toggleHabit, removeHabit } = habitStore
</script>

<template>
  <div class="habit-list">
    <h2>My Habits</h2>
    <p v-if="habits.length === 0" class="empty-msg">No habits yet — add one above!</p>
    <ul v-else>
      <li v-for="habit in habits" :key="habit.id" :class="{ completed: habit.completed }">
        <span class="habit-name" @click="toggleHabit(habit.id)">
          {{ habit.name }}
        </span>
        <div class="actions">
          <button class="toggle-btn" @click="toggleHabit(habit.id)">
            {{ habit.completed ? 'Undo' : 'Done' }}
          </button>
          <button class="remove-btn" @click="removeHabit(habit.id)">Remove</button>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.habit-list {
  margin-bottom: 24px;
}
.habit-list h2 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 10px;
  color: #1e293b;
}
.empty-msg {
  color: #888;
  font-size: 14px;
}
ul {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background: #fff;
  gap: 12px;
}
li.completed .habit-name {
  text-decoration: line-through;
  color: #aaa;
}
.habit-name {
  flex: 1;
  cursor: pointer;
  font-size: 14px;
  color: #1e293b;
}
.actions {
  display: flex;
  gap: 6px;
}
.toggle-btn,
.remove-btn {
  padding: 4px 12px;
  border-radius: 5px;
  font-size: 13px;
  cursor: pointer;
  border: 1px solid;
}
.toggle-btn {
  background: #f0fdf4;
  border-color: #86efac;
  color: #166534;
}
.toggle-btn:hover {
  background: #dcfce7;
}
.remove-btn {
  background: #fef2f2;
  border-color: #fca5a5;
  color: #991b1b;
}
.remove-btn:hover {
  background: #fee2e2;
}
</style>
