const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const {
  getAllProperties,
  getMyProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  toggleVisibility,
} = require('../controllers/propertyController');

router.get('/', getAllProperties);
router.get('/mine', protect, getMyProperties);
router.get('/:id', getPropertyById);
router.post('/', protect, createProperty);
router.put('/:id', protect, updateProperty);
router.delete('/:id', protect, deleteProperty);
router.patch('/:id/visibility', protect, toggleVisibility);

module.exports = router;
