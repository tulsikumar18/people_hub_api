const db = require('../config/db');

// @desc    Get dashboard analytics and statistics
// @route   GET /dashboard
// @access  Public
const getDashboardStats = async (req, res, next) => {
  try {
    // Run dashboard query promises in parallel
    const [
      [totalEmployeesRow],
      [totalDepartmentsRow],
      [activeEmployeesRow],
      [inactiveEmployeesRow],
      [avgSalaryRow],
      [employeesPerDeptRows]
    ] = await Promise.all([
      db.query('SELECT COUNT(*) as count FROM employees'),
      db.query('SELECT COUNT(*) as count FROM departments'),
      db.query("SELECT COUNT(*) as count FROM employees WHERE status = 'Active'"),
      db.query("SELECT COUNT(*) as count FROM employees WHERE status = 'Inactive'"),
      db.query('SELECT AVG(salary) as avgSalary FROM employees'),
      db.query(`
        SELECT 
          d.id as departmentId, 
          d.departmentName, 
          COUNT(e.id) as employeeCount 
        FROM departments d
        LEFT JOIN employees e ON d.id = e.departmentId
        GROUP BY d.id, d.departmentName
        ORDER BY employeeCount DESC, d.departmentName ASC
      `)
    ]);

    const totalEmployees = totalEmployeesRow[0]?.count || 0;
    const totalDepartments = totalDepartmentsRow[0]?.count || 0;
    const activeEmployees = activeEmployeesRow[0]?.count || 0;
    const inactiveEmployees = inactiveEmployeesRow[0]?.count || 0;
    const averageSalary = avgSalaryRow[0]?.avgSalary ? parseFloat(Number(avgSalaryRow[0].avgSalary).toFixed(2)) : 0.00;

    // Formatting employees per department
    const employeesPerDepartment = employeesPerDeptRows.map(row => ({
      departmentId: row.departmentId,
      departmentName: row.departmentName,
      employeeCount: row.employeeCount
    }));

    return res.status(200).json({
      success: true,
      message: 'Dashboard statistics retrieved successfully',
      data: {
        totalEmployees,
        totalDepartments,
        activeEmployees,
        inactiveEmployees,
        averageSalary,
        employeesPerDepartment
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboardStats
};
