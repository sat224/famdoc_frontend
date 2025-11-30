<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '../../stores/auth.store'

const username = ref<string>('')
const password = ref<string>('')
const authStore = useAuthStore()
const handleLogin = async () => {
  const payload = { username: username.value, password: password.value }
  await authStore.login(payload)
}
</script>
<template>
  <div class="main_container">
    <h1>Login</h1>
    <form class="login-form" action="" @submit.prevent="handleLogin">
      <label for="username">username</label>
      <input
        v-model="username"
        type="text"
        name="username"
        placeholder="username" />
      <label for="password">password</label>
      <input
        v-model="password"
        type="password"
        name="password"
        placeholder="password" />
      <button class="submit_btn">login</button>
    </form>
  </div>
</template>

<style scoped>
.login-form {
  display: flex;
  flex-direction: column;
}
.submit_btn {
  margin-top: 12px;
}
</style>
