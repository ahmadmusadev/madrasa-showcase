import { defineConfig } from 'astro/config';

const BASE_PATH = '/madrasa-showcase';

/**
 * مارک ڈاؤن کے تمام اندرونی روابط اور تصاویر کے پتوں پر بیس پاتھ خودکار لگاتا ہے۔
 */
function rehypePrefixBase() {
  const cleanBase = BASE_PATH.replace(/\/+$/, '');
  const prefix = (val) => {
    if (typeof val !== 'string' || !val.startsWith('/')) return val;
    if (val === cleanBase || val.startsWith(`${cleanBase}/`)) return val;
    return `${cleanBase}${val}`;
  };
  const visit = (node) => {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'element' && node.properties) {
      if (node.tagName === 'a' && node.properties.href) {
        node.properties.href = prefix(node.properties.href);
      }
      if (node.tagName === 'img' && node.properties.src) {
        node.properties.src = prefix(node.properties.src);
      }
    }
    if (Array.isArray(node.children)) {
      for (const child of node.children) visit(child);
    }
  };
  return (tree) => {
    visit(tree);
  };
}

export default defineConfig({
  site: 'https://ahmadmusadev.github.io',
  base: BASE_PATH,
  output: 'static',
  markdown: {
    rehypePlugins: [rehypePrefixBase]
  }
});
