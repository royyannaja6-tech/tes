const express = require('express');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Halaman utama
app.get('/', (req, res) => {
  res.send(`
    <h1>Halo Express.js!</h1>
    <p>Website sederhana dengan Node.js dan Express.</p>
    <a href="/about">Tentang</a>
  `);
});

// Halaman about
app.get('/about', (req, res) => {
  res.send(`
    <h1>Tentang</h1>
    <p>Ini halaman tentang.</p>
    <a href="/">Kembali</a>
  `);
});

// API sederhana
app.get('/api/hello', (req, res) => {
  res.json({
    message: 'Hello World',
    status: 'success'
  });
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});