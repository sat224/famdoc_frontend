<template>
  <nav class="p-4 flex gap-4">
    <RouterLink to="/auth/register">Register</RouterLink>
    <RouterLink to="/auth/login">login</RouterLink>
    <RouterLink to="/dashboard/me">dashboard</RouterLink>
  </nav>
  <RouterView />
</template>
<style scoped></style>
