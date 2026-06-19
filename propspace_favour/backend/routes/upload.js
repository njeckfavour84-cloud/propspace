const express = require('express');
const router = express.Router();
const protect = require('../middleware/auth');
const createUploader = require('../middleware/upload');

const avatarUpload = createUploader('avatars');
const propertyUpload = createUploader('properties');

router.post('/avatar', protect, avatarUpload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  const url = `${req.protocol}://${req.get('host')}/uploads/avatars/${req.file.filename}`;
  res.json({ url });
});

router.post('/property', protect, propertyUpload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  const url = `${req.protocol}://${req.get('host')}/uploads/properties/${req.file.filename}`;
  res.json({ url });
});

module.exports = router;
