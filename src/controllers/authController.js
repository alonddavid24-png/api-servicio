const jwt = require('jsonwebtoken');
const userService = require('../services/userService');

exports.register = async (req, res) => {
  try {
    const user = await userService.createUser(req.body);

    res.status(201).json({
      message: 'Usuario registrado correctamente',
      user
    });

  } catch (error) {
    res.status(400).json({
      error: error.message
    });
  }
};

exports.login = async (req, res) => {
  try {
    const user = await userService.getUserByEmail(req.body.email);

    if (!user) {
      return res.status(400).json({
        message: 'Usuario no encontrado'
      });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({
      message: 'Login exitoso',
      token
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};