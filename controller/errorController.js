module.exports = (err, req, res, next) => {
  err.statusCode = err.statusCode || 400;

  res.status(err.statusCode).json({
    status: err.status,
    error: err,
    message: err.message,
    stack: err.stack,
  });
};
