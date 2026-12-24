import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// La foto de la vista previa (WhatsApp, redes) necesita la dirección completa.
// Vercel la da al publicar; en local se queda en /compartir.jpg.
const dominio = process.env.VERCEL_PROJECT_PRODUCTION_URL
const vistaPrevia = {
  name: 'vista-previa',
  transformIndexHtml: (html) => html.replace('__SITIO__', dominio ? `https://${dominio}` : ''),
}

export default defineConfig({
  plugins: [react(), vistaPrevia],
  resolve: {
    alias: {
      '@': path.resolve(process.cwd(), './src'),
    },
  },
})
