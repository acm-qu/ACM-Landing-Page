import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // The 3D stage loads lazily, so Vite would only find these late and reload the page
  optimizeDeps: { include: ['three', '@react-three/fiber', 'three/addons/loaders/GLTFLoader.js'] },
})
