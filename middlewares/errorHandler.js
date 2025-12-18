const errorHandler = (err, req, res, next) => {
  // Log full error for development debugging
  console.error(err);

  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || "Internal Server Error";

  res.status(statusCode).json({
    code: statusCode,
    message: message,
  });
};

export default errorHandler;
