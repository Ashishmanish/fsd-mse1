const express = require('express');
const router = express.Router();

const {
  addProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProduct,
  filterByCategory,
} = require('../controllers/productController');

// IMPORTANT: /search and /category must be defined BEFORE /:id
// so Express does not treat "search" or "category" as an ID parameter

// GET /products/search?name=xyz
router.get('/search', searchProduct);

// GET /products/category?cat=xyz
router.get('/category', filterByCategory);

// POST /products
router.post('/', addProduct);

// GET /products
router.get('/', getAllProducts);

// GET /products/:id
router.get('/:id', getProductById);

// PUT /products/:id
router.put('/:id', updateProduct);

// DELETE /products/:id
router.delete('/:id', deleteProduct);

module.exports = router;
