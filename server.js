const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

const APIFY_ITEMS_URL = process.env.APIFY_ITEMS_URL || '';

app.get('/', (req, res) => {
  res.send('Serwer vinted-backend z integracją Apify działa poprawnie!');
});

app.get(['/api/products', '/products', '/api/vinted/products'], async (req, res) => {
  if (!APIFY_ITEMS_URL) {
    return res.json({
      status: 'ok',
      source: 'render-proxy',
      userId: req.query.userId || '159284720',
      items: []
    });
  }

  try {
    const response = await fetch(APIFY_ITEMS_URL);
    if (!response.ok) {
      throw new Error(`Apify HTTP ${response.status}`);
    }
    const rawItems = await response.json();

    const items = (Array.isArray(rawItems) ? rawItems : []).map((item, idx) => {
      const mainPhoto = Array.isArray(item.photos)
        ? (item.photos.find((p) => p.is_main) || item.photos[0])
        : null;

      return {
        id: item.id || item.item_id || idx + 1,
        title: item.title || item.name || item.display_title || 'Produkt z Vinted',
        price: item.price?.amount || item.price_amount || item.price || 0,
        currency: item.price?.currency_code || item.price_currency || item.currency || 'PLN',
        size: item.size_title || item.size || '',
        brand: item.brand_title || item.brand || '',
        condition: item.status || item.condition || 'Stan bardzo dobry',
        category: item.category || 'Odzież',
        image: mainPhoto?.url || mainPhoto?.full_size_url || item.photo?.url || item.image || item.thumbnail || '',
        url: item.url || (item.path ? `https://www.vinted.pl${item.path}` : 'https://www.vinted.pl/member/159284720-karolinasucharska')
      };
    });

    res.json({
      status: 'ok',
      source: 'apify-live',
      userId: req.query.userId || '159284720',
      items
    });
  } catch (err) {
    console.error('Błąd pobierania z Apify:', err.message);
    res.status(500).json({ status: 'error', message: err.message, items: [] });
  }
});

app.get(['/api/reviews', '/reviews', '/api/vinted/reviews'], (req, res) => {
  res.json({
    status: 'ok',
    source: 'render-proxy',
    userId: req.query.userId || '159284720',
    reviews: []
  });
});

app.listen(PORT, () => {
  console.log(`Serwer działa na porcie ${PORT}`);
});
