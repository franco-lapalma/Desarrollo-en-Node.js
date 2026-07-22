const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${err.message}`);

  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      success: false,
      data: null,
      message: messages.join(', '),
    });
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return res.status(409).json({
      success: false,
      data: null,
      message: `El campo '${field}' ya existe`,
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      data: null,
      message: `ID inválido: ${err.value}`,
    });
  }

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    data: null,
    message: statusCode === 500 ? 'Error interno del servidor' : err.message,
  });
};

module.exports = errorHandler;