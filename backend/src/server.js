import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import app from './app.js';
import { startSessionExpirationSweeper } from './routes/tracking.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;

// Serve frontend static build if built (untuk server lokal; di Vercel static file dilayani CDN)
const frontendDist = path.join(__dirname, '../../frontend/dist');
app.use(express.static(frontendDist));

app.get('*', (req, res) => {
  const indexPath = path.join(frontendDist, 'index.html');
  res.sendFile(indexPath, (err) => {
    if (err) {
      res.status(404).send('Frontend build not found. Run `npm run build` in frontend/ first.');
    }
  });
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
    // Jalankan pengecekan otomatis untuk sesi tidak aktif (Expired)
    startSessionExpirationSweeper();
  });
}

export default app;
