const express = require('express');
const router = express.Router();
const {
  createEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  updateEmployeeStatus,
  exportEmployees
} = require('../controllers/employeeController');
const { validateEmployee, validateEmployeeStatus } = require('../middlewares/validation');

// Routes mapped to /employees

// Export route MUST be declared before /:id parameter matching
router.get('/export', exportEmployees);

router.route('/')
  .post(validateEmployee, createEmployee)
  .get(getAllEmployees);

router.route('/:id')
  .get(getEmployeeById)
  .put(validateEmployee, updateEmployee)
  .delete(deleteEmployee);

router.patch('/:id/status', validateEmployeeStatus, updateEmployeeStatus);

module.exports = router;
