const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Serve static files from /public with proper video streaming support
app.use(express.static(path.join(__dirname, 'public'), {
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.mp4')) {
      res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('Content-Type', 'video/mp4');
    }
  }
}));

// Root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n  ██╗  ██╗███████╗██████╗  ██████╗ ███████╗███╗   ██╗`);
  console.log(`  ██║  ██║██╔════╝██╔══██╗██╔════╝ ██╔════╝████╗  ██║`);
  console.log(`  ███████║█████╗  ██████╔╝██║  ███╗█████╗  ██╔██╗ ██║`);
  console.log(`  ██╔══██║██╔══╝  ██╔══██╗██║   ██║██╔══╝  ██║╚██╗██║`);
  console.log(`  ██║  ██║███████╗██║  ██║╚██████╔╝███████╗██║ ╚████║`);
  console.log(`  ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝╚═╝  ╚═══╝\n`);
  console.log(`  LUXURY HYPERCARS — Server running at http://localhost:${PORT}\n`);
});
