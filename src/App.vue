<script setup lang="ts">
import NavBar from "./components/layout/navbar.vue";
import FooterSection from "./components/layout/footerSection.vue";
import { RouterView } from "vue-router";
</script>

<template>
  <NavBar />
  <a href="#main-content" class="skip-link">Saltar al contenido</a>
  <main id="main-content">
    <RouterView />
  </main>
  <FooterSection />
</template>
