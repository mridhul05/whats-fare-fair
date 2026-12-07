const router = require('express').Router();
const axios = require('axios');
const cheerio = require('cheerio');
const MenuItem = require('../models/MenuItem');
const auth = require('../middleware/auth');

// Scrapes menu items from an HTML page and stores them in menu_data
router.post('/', auth, async (req, res) => {
  try {
    const url = req.body.url || process.env.SCRAPE_URL;
    const { data: html } = await axios.get(url, { timeout: 10000 });
    const $ = cheerio.load(html);
    const items = [];
    $('.menu-item').each((_, el) => {
      const price = parseFloat($(el).find('.price').text().replace(/[^0-9.]/g, ''));
      items.push({
        name: $(el).find('.name').text().trim(),
        description: $(el).find('.desc').text().trim(),
        price,
        category: $(el).find('.category').text().trim() || 'Other',
        veg: $(el).attr('data-veg') !== 'false',
        source: 'scraped',
      });
    });
    if (!items.length) return res.status(404).json({ message: 'No menu items found at URL' });
    const saved = await MenuItem.insertMany(items, { ordered: false });
    res.status(201).json({ message: `${saved.length} items scraped and stored`, items: saved });
  } catch (err) {
    res.status(500).json({ message: 'Scraping failed: ' + err.message });
  }
});

module.exports = router;
