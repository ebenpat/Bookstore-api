const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/books', (req, res) => {
  res.json([
    { id: 1, title: 'The Cat in the Hat', author: 'Edward Owusu' },
    { id: 2, title: '1984', author: 'George Orwell' },
    { id: 3, title: 'Dune', author: 'Frank Herbert' }
  ]);
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});