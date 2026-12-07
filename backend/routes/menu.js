const router = require('express').Router();
const MenuItem = require('../models/MenuItem');
const auth = require('../middleware/auth');

// READ all (public)
router.get('/', async (req, res) => {
  const items = await MenuItem.find().sort({ createdAt: -1 });
  res.json(items);
});

// READ one (public)
router.get('/:id', async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json(item);
  } catch {
    res.status(400).json({ message: 'Invalid id' });
  }
});

// INSERT (protected)
router.post('/', auth, async (req, res) => {
  try {
    const item = await MenuItem.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE (protected)
router.delete('/:id', auth, async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: 'Item not found' });
    res.json({ message: 'Item deleted' });
  } catch {
    res.status(400).json({ message: 'Invalid id' });
  }
});

module.exports = router;
