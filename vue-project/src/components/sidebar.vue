<template>
  <nav class="sidebar">
    <div class="sidebar-header">
      <h2>RHFlow</h2>
    </div>
    <ul class="sidebar-list">
      <li class="rad"><router-link to="/employe">Employé</router-link></li>
      <li class="rad"><router-link to="/contrat">Contrat</router-link></li>
      <li class="rad"><router-link to="/structure">Structure</router-link></li>
    </ul>
  </nav>
</template>
<script setup>


</Script>

<style scoped>
.sidebar {
  width: 240px;
  min-height: 100vh;
  background: #1e293b;
  color: #f8fafc;
  padding: 24px 18px;
  box-sizing: border-box;
}
.sidebar-header h2 {
  margin: 0 0 20px;
  font-size: 1.1rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.sidebar-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.rad {
  margin-bottom: 14px;
}
.rad a {
  display: block;
  padding: 12px 14px;
  border-radius: 10px;
  color: #cbd5e1;
  text-decoration: none;
  transition: background 0.2s ease, color 0.2s ease;
}
.rad a:hover {
  background: rgba(213, 224, 234, 0.933);
  color: #ffffff;
}
</style>