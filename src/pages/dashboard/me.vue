<script setup lang="ts">
import { ref } from 'vue'

const username = ref<string>('satyender')
const email = ref<string>('satyender@example.com')
const role = ref<string>('EMPLOYEE')
</script>
<template>
  <div class="main_container">
    <h1>Hi User</h1>
    <table class="user_details">
      <thead>
        <th>username</th>
        <th>email</th>
        <th>role</th>
      </thead>
      <tbody>
        <td>{{ username }}</td>
        <td>{{ email }}</td>
        <td>{{ role }}</td>
      </tbody>
    </table>
  </div>
</template>

<style scoped></style>
