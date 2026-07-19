// Global Error Handler Middleware
const errorHandler = (err, req, res, next) => {
  console.error('Unhandled Error Stack:', err.stack);
  
  // Custom status code or default to 500
  const statusCode = err.statusCode || 500;
  
  // Check for specific error types (e.g. database, JSON syntax)
  let message = err.message || 'Internal Server Error';
  let errors = err.errors || [];
  
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    message = 'Invalid JSON request payload';
  } else if (err.code === 'ER_DUP_ENTRY') {
    // MySQL unique constraint violation
    return res.status(409).json({
      success: false,
      message: 'Duplicate entry error: Resource already exists.',
      errors: [err.message]
    });
  }

  res.status(statusCode).json({
    success: false,
    message,
    errors: errors.length > 0 ? errors : [message]
  });
};

module.exports = errorHandler;
