const { body, validationResult } = require('express-validator');

// Helper to handle and format validation errors
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map(err => `${err.path}: ${err.msg}`);
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errorMessages
    });
  }
  next();
};

// Department structural validation
const validateDepartment = [
  body('departmentName')
    .trim()
    .notEmpty().withMessage('Department name is mandatory')
    .isString().withMessage('Department name must be a string')
    .isLength({ max: 100 }).withMessage('Department name cannot exceed 100 characters'),
  handleValidationErrors
];

// Employee structural validation
const validateEmployee = [
  body('employeeCode')
    .trim()
    .notEmpty().withMessage('Employee code is mandatory')
    .isLength({ max: 20 }).withMessage('Employee code cannot exceed 20 characters'),
  
  body('fullName')
    .trim()
    .notEmpty().withMessage('Full name is mandatory')
    .isLength({ max: 100 }).withMessage('Full name cannot exceed 100 characters'),
  
  body('email')
    .trim()
    .notEmpty().withMessage('Email is mandatory')
    .isEmail().withMessage('Must be a valid email address')
    .isLength({ max: 100 }).withMessage('Email cannot exceed 100 characters'),
  
  body('mobile')
    .optional({ nullable: true, checkFalsy: true })
    .trim()
    .isNumeric().withMessage('Mobile should contain only digits')
    .isLength({ min: 10, max: 15 }).withMessage('Mobile number must be between 10 and 15 digits'),
  
  body('departmentId')
    .notEmpty().withMessage('Department ID is mandatory')
    .isInt({ min: 1 }).withMessage('Department ID must be a valid positive integer'),
  
  body('designation')
    .optional({ nullable: true, checkFalsy: true })
    .trim()
    .isLength({ max: 100 }).withMessage('Designation cannot exceed 100 characters'),
  
  body('salary')
    .optional({ nullable: true, checkFalsy: true })
    .isFloat({ min: 0.01 }).withMessage('Salary must be a positive number'),
  
  body('status')
    .optional()
    .isIn(['Active', 'Inactive']).withMessage('Status must be Active or Inactive'),
    
  handleValidationErrors
];

// Employee Status update validation
const validateEmployeeStatus = [
  body('status')
    .trim()
    .notEmpty().withMessage('Status is mandatory')
    .isIn(['Active', 'Inactive']).withMessage('Status must be Active or Inactive'),
  handleValidationErrors
];

module.exports = {
  validateDepartment,
  validateEmployee,
  validateEmployeeStatus
};
