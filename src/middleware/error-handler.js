// API xatolarini markazlashtirish

export function notFound(req, res) {
  return res.status(404).json({
    statusCode: 404,
    message: `Route not found: ${req.originalUrl}`
  });
}

export function globalError(error, req, res, next) {
  const statusCode = error.statusCode || 500;
  const message = error.message || 'Internal server error';

  return res.status(statusCode).json({
    statusCode,
    message
  });
}
