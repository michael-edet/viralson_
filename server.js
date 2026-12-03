import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

// Redirect HTTrack-rewritten CDN asset requests to real CDN
app.use('/cdnjs.cloudflare.com', (req, res) => {
  res.redirect(301, `https://cdnjs.cloudflare.com${req.url}`);
});

// Silence HTTrack-rewritten AdSense script requests
app.use('/pagead2.googlesyndication.com', (_req, res) => {
  res.status(204).end();
});

// Serve static site from workspace root
app.use(express.static(__dirname, {
  extensions: ['html'],
}));

// Fallback to root index.html for unmatched routes
app.use((_req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Viral Son server running at http://${HOST}:${PORT}`);
});
