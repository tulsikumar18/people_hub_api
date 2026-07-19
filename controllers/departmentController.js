const Department = require('../models/departmentModel');

// @desc    Create a new department
// @route   POST /departments
// @access  Public
const createDepartment = async (req, res, next) => {
  try {
    const { departmentName } = req.body;

    // Check if department name already exists (case-insensitive)
    const existingDept = await Department.findByName(departmentName);
    if (existingDept) {
      return res.status(409).json({
        success: false,
        message: 'Department name already exists',
        errors: ['Department name must be unique']
      });
    }

    const insertId = await Department.create(departmentName);
    const newDept = await Department.findById(insertId);

    return res.status(201).json({
      success: true,
      message: 'Department created successfully',
      data: newDept
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all departments
// @route   GET /departments
// @access  Public
const getAllDepartments = async (req, res, next) => {
  try {
    const departments = await Department.findAll();
    return res.status(200).json({
      success: true,
      message: 'Departments retrieved successfully',
      data: departments
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update department name
// @route   PUT /departments/:id
// @access  Public
const updateDepartment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { departmentName } = req.body;

    // Check if department exists
    const dept = await Department.findById(id);
    if (!dept) {
      return res.status(404).json({
        success: false,
        message: 'Department not found',
        errors: [`Department with ID ${id} does not exist`]
      });
    }

    // Check if new name matches another department's name (excluding this one)
    const duplicate = await Department.findByName(departmentName);
    if (duplicate && duplicate.id !== parseInt(id, 10)) {
      return res.status(409).json({
        success: false,
        message: 'Department name already exists',
        errors: ['Department name must be unique']
      });
    }

    await Department.update(id, departmentName);
    const updatedDept = await Department.findById(id);

    return res.status(200).json({
      success: true,
      message: 'Department updated successfully',
      data: updatedDept
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a department
// @route   DELETE /departments/:id
// @access  Public
const deleteDepartment = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check if department exists
    const dept = await Department.findById(id);
    if (!dept) {
      return res.status(404).json({
        success: false,
        message: 'Department not found',
        errors: [`Department with ID ${id} does not exist`]
      });
    }

    // Check if there are employees in this department
    const hasEmployees = await Department.hasEmployees(id);
    if (hasEmployees) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete department having employees',
        errors: ['This department contains active employees. Please reassign or delete them first.']
      });
    }

    await Department.delete(id);

    return res.status(200).json({
      success: true,
      message: 'Department deleted successfully',
      data: { id: parseInt(id, 10) }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createDepartment,
  getAllDepartments,
  updateDepartment,
  deleteDepartment
};
