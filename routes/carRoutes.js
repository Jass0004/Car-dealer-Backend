const express = require('express');
const router = express.Router();
const {
  getCars,
  getFeaturedCars,
  getLatestCars,
  getCarById,
  getRelatedCars,
  getBrands,
  createCar,
  updateCar,
  deleteCar,
  getCarStats,
  compareCars,
} = require('../controllers/carController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.get('/', getCars);
router.get('/featured', getFeaturedCars);
router.get('/latest', getLatestCars);
router.get('/brands', getBrands);
router.post('/compare', compareCars);
router.get('/stats', protect, getCarStats);
router.get('/:id', getCarById);
router.get('/:id/related', getRelatedCars);

// Admin routes
router.post('/', protect, upload.array('images', 10), createCar);
router.put('/:id', protect, upload.array('images', 10), updateCar);
router.delete('/:id', protect, deleteCar);

module.exports = router;
