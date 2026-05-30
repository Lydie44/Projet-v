<template>
  <div class="laty">
    <Sidebar />
    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import Sidebar from './components/sidebar.vue';
</script>

<style scoped>
.laty {
 display: flex;
 min-height: 100vh;
}
.content {
  flex: 1;
  padding: 28px 32px;
  box-sizing: border-box;
}
</style>

