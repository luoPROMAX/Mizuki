<template>
  <div class="markdown-renderer">
    <div v-html="renderedMarkdown"></div>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from 'vue';
import { marked } from 'marked';

export default defineComponent({
  name: 'MarkdownRenderer',
  props: {
    content: {
      type: String as PropType<string>,
      required: true
    }
  },
  computed: {
    renderedMarkdown(): string {
      return marked(this.content);
    }
  }
});
</script>

<style scoped>
.markdown-renderer {
  /* Add any specific styles for the Markdown renderer here */
}
</style>