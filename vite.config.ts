export default {
  plugins: [
    (await import("@vitejs/plugin-react")).default(),
    (await import("@tailwindcss/vite")).default(),
  ],
} satisfies import("vite").UserConfig;
