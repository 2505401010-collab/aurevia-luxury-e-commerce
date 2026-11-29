export const errorHandler = (err, req, res, next) => {
  console.error('\x1b[31m%s\x1b[0m', `[AUREVIA API ERROR] ${err.stack || err.message}`);

  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message || 'Internal Maison Server Error';

  // Mongoose Bad ObjectId
  if (err.name === 'CastError') {
    message = 'Resource identifier invalid';
    statusCode = 404;
  }

  // Mongoose Duplicate Key
  if (err.code === 11000) {
    message = 'Confidential client record already registered with these credentials';
    statusCode = 400;
  }

  // Mongoose Validation Error
  if (err.name === 'ValidationError') {
    message = Object.values(err.errors).map(val => val.message).join(', ');
    statusCode = 400;
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};
