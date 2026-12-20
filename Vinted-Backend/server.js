const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

// Przykładowe endpointy dla Twojej strony (ID: 159284720)
app.get('/', (req, res) => {
  res.send('Serwer vinted-backend działa poprawnie!');
});

app.get('/api/products', async (req, res) => {
  // Tutaj w przyszłości możesz podpiąć pobieranie na żywo z Vinted / Apify
  res.json({
    status: 'ok',
    source: 'render-proxy',
    userId: '159284720',
    items: []
  });
});

app.get('/api/reviews', async (req, res) => {
  res.json({
    status: 'ok',
    source: 'render-proxy',
    userId: '159284720',
    reviews: []
  });
});

app.listen(PORT, () => {
  console.log(`Serwer działa na porcie ${PORT}`);
});