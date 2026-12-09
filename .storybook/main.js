import tailwindcss from '@tailwindcss/vite';

/** @type { import('@storybook/nextjs-vite').StorybookConfig } */
const config = {
  stories: [
    '../src/**/*.mdx',
    '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'
  ],
  addons: [
    '@chromatic-com/storybook',
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
    '@storybook/addon-mcp',
    '@storybook/addon-designs'
  ],
  framework: '@storybook/nextjs-vite',
  staticDirs: ['../public'],
  // Next.js compiles Tailwind via its Turbopack loader, so Storybook's Vite build needs the plugin too
  async viteFinal(config, { configType }) {
    config.plugins = [...(config.plugins ?? []), tailwindcss()];
    // GitHub Pages serves this Storybook under /vod-site-design-system/, so root paths like "/images/…" 404 there.
    // Prefix them in the static build only; `storybook dev` and the Next app keep plain root paths.
    if (configType === 'PRODUCTION') {
      const base = '/vod-site-design-system';
      config.plugins.push({
        name: 'pages-base-path',
        enforce: 'pre',
        transform(code, id) {
          if (!/\/src\/.*\.(t|j)sx?$/.test(id) || !code.includes('/images/')) return null;
          return code.replace(/(["'`(])\/images\//g, `$1${base}/images/`);
        },
      });
    }
    return config;
  }
};
export default config;
