const express = require('express');
const router = express.Router();
const { 
  createDepartment, 
  getAllDepartments, 
  updateDepartment, 
  deleteDepartment 
} = require('../controllers/departmentController');
const { validateDepartment } = require('../middlewares/validation');

// Routes mapped to /departments
router.route('/')
  .post(validateDepartment, createDepartment)
  .get(getAllDepartments);

router.route('/:id')
  .put(validateDepartment, updateDepartment)
  .delete(deleteDepartment);

module.exports = router;
