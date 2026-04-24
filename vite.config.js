import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import fs from 'fs'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'api-server',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          if (req.url.startsWith('/api')) {
            const apiPath = req.url.split('?')[0];
            const filePath = path.join(__dirname, apiPath + '.js');
            
            if (fs.existsSync(filePath)) {
              try {
                const module = await server.ssrLoadModule(filePath);
                // Mock res.status, res.json for the serverless handler
                res.status = (code) => {
                  res.statusCode = code;
                  return res;
                };
                res.json = (data) => {
                  res.setHeader('Content-Type', 'application/json');
                  res.end(JSON.stringify(data));
                };
                
                await module.default(req, res);
                return;
              } catch (e) {
                console.error(e);
                res.statusCode = 500;
                res.end('Internal Server Error');
                return;
              }
            }
          }
          next();
        });
      },
    },
  ],
})
