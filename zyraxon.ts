export default {
  name: "zyraxon-studio",
  framework: "vite",
  runtime: "static",
  build: {
    command: "npm ci && npm run build",
    outDir: "dist",
  },
  preview: {
    command: "npm run dev",
    port: 5173,
  },
};
