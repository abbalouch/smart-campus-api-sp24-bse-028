// Central error handler. Express recognises it by its four parameters.
function errorHandler(err, req, res, _next) {
  const isBadInput = err.name === 'CastError' || err.name === 'ValidationError';
  const status = isBadInput ? 400 : err.status || err.statusCode || 500;

  if (status >= 500) {
    console.error(err);
  }

  res.status(status).json({
    message: status >= 500 ? 'Internal server error' : err.message,
  });
}

module.exports = errorHandler;
