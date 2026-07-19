const Employee = require('../models/employeeModel');
const Department = require('../models/departmentModel');
const { exportEmployeesToCSV } = require('../utils/csvExporter');

// @desc    Create a new employee
// @route   POST /employees
// @access  Public
const createEmployee = async (req, res, next) => {
  try {
    const { employeeCode, fullName, email, mobile, departmentId, designation, salary, status } = req.body;

    // Check if Department exists
    const departmentExists = await Department.findById(departmentId);
    if (!departmentExists) {
      return res.status(400).json({
        success: false,
        message: 'Department validation failed',
        errors: [`Department with ID ${departmentId} does not exist`]
      });
    }

    // Check if Employee Code is unique
    const codeDup = await Employee.findByEmployeeCode(employeeCode);
    if (codeDup) {
      return res.status(409).json({
        success: false,
        message: 'Employee code already exists',
        errors: [`Employee code '${employeeCode}' is already registered`]
      });
    }

    // Check if Email is unique
    const emailDup = await Employee.findByEmail(email);
    if (emailDup) {
      return res.status(409).json({
        success: false,
        message: 'Email already exists',
        errors: [`Email '${email}' is already registered`]
      });
    }

    const insertId = await Employee.create(req.body);
    const newEmployee = await Employee.findById(insertId);

    return res.status(201).json({
      success: true,
      message: 'Employee added successfully',
      data: newEmployee
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all employees with pagination, search, department, and status filters
// @route   GET /employees
// @access  Public
const getAllEmployees = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search, department, status } = req.query;

    const parsedPage = parseInt(page, 10);
    const parsedLimit = parseInt(limit, 10);

    const filters = {
      page: parsedPage > 0 ? parsedPage : 1,
      limit: parsedLimit > 0 ? parsedLimit : 10,
      search,
      department,
      status
    };

    const total = await Employee.countAll(filters);
    const employees = await Employee.findAll(filters);
    const totalPages = Math.ceil(total / filters.limit);

    return res.status(200).json({
      success: true,
      message: 'Employees retrieved successfully',
      data: {
        total,
        page: filters.page,
        limit: filters.limit,
        totalPages,
        employees
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get employee by ID
// @route   GET /employees/:id
// @access  Public
const getEmployeeById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const employee = await Employee.findById(id);

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
        errors: [`Employee with ID ${id} does not exist`]
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Employee retrieved successfully',
      data: employee
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update employee details
// @route   PUT /employees/:id
// @access  Public
const updateEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { employeeCode, fullName, email, mobile, departmentId, designation, salary, status } = req.body;

    // Check if employee exists
    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
        errors: [`Employee with ID ${id} does not exist`]
      });
    }

    // Check if Department exists
    const departmentExists = await Department.findById(departmentId);
    if (!departmentExists) {
      return res.status(400).json({
        success: false,
        message: 'Department validation failed',
        errors: [`Department with ID ${departmentId} does not exist`]
      });
    }

    // Check unique employee code (excluding self)
    const codeDup = await Employee.findByEmployeeCode(employeeCode);
    if (codeDup && codeDup.id !== parseInt(id, 10)) {
      return res.status(409).json({
        success: false,
        message: 'Employee code already exists',
        errors: [`Employee code '${employeeCode}' is already registered`]
      });
    }

    // Check unique email (excluding self)
    const emailDup = await Employee.findByEmail(email);
    if (emailDup && emailDup.id !== parseInt(id, 10)) {
      return res.status(409).json({
        success: false,
        message: 'Email already exists',
        errors: [`Email '${email}' is already registered`]
      });
    }

    await Employee.update(id, req.body);
    const updatedEmployee = await Employee.findById(id);

    return res.status(200).json({
      success: true,
      message: 'Employee updated successfully',
      data: updatedEmployee
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete employee
// @route   DELETE /employees/:id
// @access  Public
const deleteEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;

    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
        errors: [`Employee with ID ${id} does not exist`]
      });
    }

    await Employee.delete(id);

    return res.status(200).json({
      success: true,
      message: 'Employee deleted successfully',
      data: { id: parseInt(id, 10) }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update employee status
// @route   PATCH /employees/:id/status
// @access  Public
const updateEmployeeStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const employee = await Employee.findById(id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
        errors: [`Employee with ID ${id} does not exist`]
      });
    }

    await Employee.updateStatus(id, status);
    const updatedEmployee = await Employee.findById(id);

    return res.status(200).json({
      success: true,
      message: `Employee status updated to ${status} successfully`,
      data: updatedEmployee
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Export filtered employees to CSV
// @route   GET /employees/export
// @access  Public
const exportEmployees = async (req, res, next) => {
  try {
    const { search, department, status } = req.query;
    const filters = { search, department, status };

    const employees = await Employee.exportAll(filters);
    const csvData = exportEmployeesToCSV(employees);

    const filename = `employees_export_${Date.now()}.csv`;

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    return res.status(200).send(csvData);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createEmployee,
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  updateEmployeeStatus,
  exportEmployees
};
