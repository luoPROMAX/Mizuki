import { marked } from 'marked';
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'MarkdownRenderer',
  props: {
    content: {
      type: String,
      required: true
    }
  },
  computed: {
    renderedContent() {
      return marked(this.content);
    }
  },
  template: `
    <div v-html="renderedContent"></div>
  `
});