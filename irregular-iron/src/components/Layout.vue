<template>
  <div class="layout">
    <header>
      <nav>
        <router-link to="/">{{ $t('nav.home') }}</router-link>
        <router-link to="/about">{{ $t('nav.about') }}</router-link>
      </nav>
    </header>
    <main>
      <slot />
    </main>
    <footer>
      <p>{{ $t('footer.text') }}</p>
    </footer>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'Layout',
});
</script>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

header {
  background-color: #f8f9fa;
  padding: 1rem;
}

nav {
  display: flex;
  gap: 1rem;
}

main {
  flex: 1;
  padding: 1rem;
}

footer {
  background-color: #f8f9fa;
  text-align: center;
  padding: 1rem;
}
</style>