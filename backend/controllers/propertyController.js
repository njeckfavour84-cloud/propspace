const Property = require('../models/Property');

// GET /api/properties — Public
exports.getAllProperties = async (req, res) => {
  try {
    const { city, minPrice, maxPrice } = req.query;
    const filter = {};
    if (city) filter.city = { $regex: city, $options: 'i' };
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    const properties = await Property.find(filter).populate('author', 'username email');
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/properties/my — Private
exports.getMyProperties = async (req, res) => {
  try {
    const properties = await Property.find({ author: req.user.id });
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/properties/:id — Public
exports.getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate('author', 'username email');
    if (!property) return res.status(404).json({ message: 'Property not found' });
    res.json(property);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/properties — Private
exports.createProperty = async (req, res) => {
  try {
    const { title, description, price, city, country, type, images } = req.body;
    if (!title || !description || !price || !city || !country || !type)
      return res.status(400).json({ message: 'All fields are required' });

    const property = await Property.create({
      title, description, price, city, country, type, images,
      author: req.user.id,
    });
    res.status(201).json(property);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// PUT /api/properties/:id — Private (author only)
exports.updateProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });
    if (property.author.toString() !== req.user.id)
      return res.status(403).json({ message: 'Forbidden: not the author' });

    const updated = await Property.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// DELETE /api/properties/:id — Private (author only)
exports.deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });
    if (property.author.toString() !== req.user.id)
      return res.status(403).json({ message: 'Forbidden: not the author' });

    await property.deleteOne();
    res.json({ message: 'Property deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};