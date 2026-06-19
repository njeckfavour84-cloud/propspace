const bcrypt = require('bcryptjs');
const User = require('../models/User');

async function getProfile(req, res) {
  const user = await User.findById(req.userId).select('-password');
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
}

async function updateProfile(req, res) {
  const { username, phone, avatar } = req.body;

  const updates = {};
  if (username !== undefined) updates.username = username;
  if (phone !== undefined) updates.phone = phone;
  if (avatar !== undefined) updates.avatar = avatar;

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ message: 'No fields provided to update' });
  }

  const user = await User.findByIdAndUpdate(
    req.userId,
    { $set: updates },
    { new: true, runValidators: true }
  ).select('-password');

  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
}

async function changePassword(req, res) {
  const { oldPassword, newPassword } = req.body;

  if (!oldPassword || !newPassword) {
    return res.status(400).json({ message: 'Both old and new passwords are required' });
  }

  const user = await User.findById(req.userId);
  if (!user) return res.status(404).json({ message: 'User not found' });

  const match = await bcrypt.compare(oldPassword, user.password);
  if (!match) {
    return res.status(401).json({ message: 'Old password is incorrect' });
  }

  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();

  res.json({ message: 'Password updated successfully' });
}

module.exports = { getProfile, updateProfile, changePassword };
