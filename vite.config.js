import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

function localNetlifyFunctions() {
  return {
    name: 'local-netlify-functions',
    configureServer(server) {
      server.middlewares.use(
        '/.netlify/functions/cv-chatbot',
        async (req, res) => {
          const { handler } = require('./netlify/functions/cv-chatbot.cjs')
          const body = await new Promise((resolve, reject) => {
            let data = ''

            req.on('data', (chunk) => {
              data += chunk
            })

            req.on('end', () => resolve(data))
            req.on('error', reject)
          })

          const response = await handler({
            httpMethod: req.method,
            headers: req.headers,
            body,
          })

          res.statusCode = response.statusCode
          res.setHeader('Content-Type', 'application/json')
          res.end(response.body)
        }
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localNetlifyFunctions()],
})
