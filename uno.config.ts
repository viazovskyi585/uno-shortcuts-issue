import { defineConfig, e, presetWind4 } from 'unocss';


const config = defineConfig({
  presets: [
    presetWind4({
      dark: 'media',
    }),
  ],
  shortcuts: {
    'custom-shortcut': 'bg-black text-white px-4 py-2 rounded-md'
  }
});

export default config;
