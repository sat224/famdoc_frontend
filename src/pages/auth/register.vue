<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '../../stores/auth.store'

const authStore = useAuthStore()
const username = ref<string>('')
const password = ref<string>('')
const email = ref<string>('')

const registerUser = async () => {
  const payload = {
    username: username.value,
    password: password.value,
    email: email.value,
  }
  console.log(payload, 'generated payload')
  await authStore.registerNewUser(payload)
}
</script>
<template>
  <div class="main_container">
    <h1>Register New User</h1>
    <form class="register-form" action="" @submit.prevent="registerUser">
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
      <label for="email">email</label>
      <input v-model="email" type="email" name="email" placeholder="email" />
      <button class="submit_btn">register</button>
    </form>
  </div>
</template>

<style scoped>
.register-form {
  display: flex;
  flex-direction: column;
}
.submit_btn {
  margin-top: 12px;
}
</style>
