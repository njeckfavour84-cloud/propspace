const mongoose = require('mongoose');
const Property = require('../models/Property');

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

async function getAllProperties(req, res) {
  const { city, type, minPrice, maxPrice } = req.query;
  const filter = {};

  filter.isPublic = true;
  if (city) filter.city = { $regex: city, $options: 'i' };
  if (type) filter.type = type;

  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  const properties = await Property.find(filter).populate('owner', 'username email');
  res.json(properties);
}

async function getMyProperties(req, res) {
  const properties = await Property.find({ owner: req.userId }).sort({ createdAt: -1 });
  res.json(properties);
}

async function getPropertyById(req, res) {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid property ID' });
  }
  const property = await Property.findById(req.params.id).populate('owner', 'username email avatar');
  if (!property) return res.status(404).json({ message: 'Property not found' });
  res.json(property);
}

async function createProperty(req, res) {
  const { title, description, price, city, country, type, images } = req.body;

  if (!title || price === undefined) {
    return res.status(400).json({ message: 'Title and price are required' });
  }

  const property = await Property.create({
    title,
    description,
    price,
    city,
    country,
    type,
    images,
    owner: req.userId
  });

  res.status(201).json(property);
}

async function updateProperty(req, res) {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid property ID' });
  }
  const property = await Property.findById(req.params.id);

  if (!property) return res.status(404).json({ message: 'Property not found' });

  if (property.owner.toString() !== req.userId) {
    return res.status(403).json({ message: 'You are not allowed to edit this listing' });
  }

  const { title, description, price, city, country, type, images } = req.body;

  const updated = await Property.findByIdAndUpdate(
    req.params.id,
    { title, description, price, city, country, type, images },
    { new: true, runValidators: true }
  );

  res.json(updated);
}

async function deleteProperty(req, res) {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid property ID' });
  }
  const property = await Property.findById(req.params.id);

  if (!property) return res.status(404).json({ message: 'Property not found' });

  if (property.owner.toString() !== req.userId) {
    return res.status(403).json({ message: 'You are not allowed to delete this listing' });
  }

  await property.deleteOne();
  res.json({ message: 'Listing deleted successfully' });
}

async function toggleVisibility(req, res) {
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid property ID' });
  }
  const property = await Property.findById(req.params.id);
  if (!property) return res.status(404).json({ message: 'Property not found' });
  if (property.owner.toString() !== req.userId) {
    return res.status(403).json({ message: 'Not allowed' });
  }
  property.isPublic = !property.isPublic;
  await property.save();
  res.json({ isPublic: property.isPublic });
}

module.exports = {
  getAllProperties,
  getMyProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty,
  toggleVisibility,
};
