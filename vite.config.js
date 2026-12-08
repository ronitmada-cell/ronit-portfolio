import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  define: {
    'import.meta.env.VITE_RESUME_AVAILABLE': JSON.stringify(
      existsSync(resolve('public', 'Ronit_Mada_CV.pdf')),
    ),
  },
})
