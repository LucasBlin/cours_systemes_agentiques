import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8000;

// Serve static files
app.use(express.static(__dirname));
app.use('/node_modules', express.static(join(__dirname, 'node_modules')));

app.get('/', (req, res) => {
    res.sendFile(join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 Reveal.js presentation server running at http://localhost:${PORT}`);
    console.log(`📝 Open http://localhost:${PORT} in your browser`);
});

