import { defineConfig } from 'vite'

// The synthetic editor is loopback-only. Keep its origin check on proxied writes.
export default defineConfig({
  server: {
    proxy: {
      '^/(api|admin)(/|$)': {
        target: 'http://127.0.0.1:4282',
        changeOrigin: true,
        configure(proxy) {
          proxy.on('proxyReq', (outgoing, req) => {
            if (req.headers.origin === 'http://' + req.headers.host &&
                /^(localhost|127\.0\.0\.1):\d+$/.test(req.headers.host || '')) {
              outgoing.setHeader('origin', 'http://127.0.0.1:4282')
            }
          })
        },
      },
    },
  },
})
