const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET /api/products
// Query params: page, limit, category, minPrice, maxPrice, q (search)
router.get('/', async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page)) || 1;
    const limit = Math.min(100, parseInt(req.query.limit)) || 20;
    const category = req.query.category;
    const minPrice = parseFloat(req.query.minPrice);
    const maxPrice = parseFloat(req.query.maxPrice);
    const q = req.query.q;

    const filter = {};
    if (category) filter.category = category;
    if (!isNaN(minPrice) || !isNaN(maxPrice)) filter.price = {};
    if (!isNaN(minPrice)) filter.price.$gte = minPrice;
    if (!isNaN(maxPrice)) filter.price.$lte = maxPrice;
    if (q) filter.name = { $regex: q, $options: 'i' };

    const skip = (page - 1) * limit;
    const [items, total] = await Promise.all([
      Product.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Product.countDocuments(filter)
    ]);

    res.json({
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      items
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/products/categories -> list categories with counts
router.get('/categories/list', async (req, res) => {
  try {
    const agg = await Product.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $project: { _id: 0, category: '$_id', count: 1 } }
    ]);
    res.json(agg);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
