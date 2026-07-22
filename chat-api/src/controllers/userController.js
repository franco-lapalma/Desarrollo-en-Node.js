const User = require('../models/User');

const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });

    res.json({
      success: true,
      data: users,
      message: 'Usuarios obtenidos exitosamente',
    });
  } catch (error) {
    next(error);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');

    if (!user) {
      return res.status(404).json({
        success: false,
        data: null,
        message: 'Usuario no encontrado',
      });
    }

    res.json({
      success: true,
      data: user,
      message: 'Usuario obtenido exitosamente',
    });
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        data: null,
        message: 'Usuario no encontrado',
      });
    }

    res.json({
      success: true,
      data: user,
      message: 'Usuario eliminado exitosamente',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getUsers, getUserById, deleteUser };