const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const {
  getAllProperties, getMyProperties, getPropertyById,
  createProperty, updateProperty, deleteProperty,
} = require('../controllers/propertyController');

router.get('/', getAllProperties);                    // Public
router.get('/my', protect, getMyProperties);          // Private
router.get('/:id', getPropertyById);                  // Public
router.post('/', protect, createProperty);            // Private
router.put('/:id', protect, updateProperty);          // Private (author)
router.delete('/:id', protect, deleteProperty);       // Private (author)

module.exports = router;