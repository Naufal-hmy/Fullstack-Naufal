const User = require('../models/userModel');

exports.getAllUsers = (req, res) => {
  const users = User.findAll();
  res.json(users);
};

exports.getUserById = (req, res) => {
  const user = User.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }
  res.json(user);
};

exports.createUser = (req, res) => {
  const newUser = User.create(req.body);
  res.status(201).json(newUser);
};
