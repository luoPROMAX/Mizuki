<template>
  <div class="closeable-page">
    <button @click="closePage" class="close-button">×</button>
    <slot></slot>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'CloseablePage',
  methods: {
    closePage() {
      this.$emit('close');
    }
  }
});
</script>

<style scoped>
.closeable-page {
  position: relative;
  padding: 20px;
  background-color: white;
  border: 1px solid #ccc;
  border-radius: 8px;
}

.close-button {
  position: absolute;
  top: 10px;
  right: 10px;
  background: none;
  border: none;
  font-size: 20px;
  cursor: pointer;
}
</style>