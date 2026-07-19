const db = require('../config/db');

// Helper to build SQL WHERE clause dynamically
const buildWhereClause = (filters) => {
  const { search, department, status } = filters;
  const whereParts = [];
  const params = [];

  if (search) {
    whereParts.push('(e.fullName LIKE ? OR e.employeeCode LIKE ? OR e.email LIKE ? OR e.designation LIKE ?)');
    const searchTerm = `%${search}%`;
    params.push(searchTerm, searchTerm, searchTerm, searchTerm);
  }

  if (department) {
    // If 'department' is a number, we assume it's departmentId.
    // Otherwise, we assume it's departmentName.
    if (!isNaN(department)) {
      whereParts.push('e.departmentId = ?');
      params.push(parseInt(department, 10));
    } else {
      whereParts.push('d.departmentName = ?');
      params.push(department);
    }
  }

  if (status) {
    whereParts.push('e.status = ?');
    params.push(status);
  }

  const whereClause = whereParts.length > 0 ? `WHERE ${whereParts.join(' AND ')}` : '';
  return { whereClause, params };
};

const Employee = {
  // Create employee
  create: async (data) => {
    const { employeeCode, fullName, email, mobile, departmentId, designation, salary, status } = data;
    const [result] = await db.query(
      `INSERT INTO employees 
       (employeeCode, fullName, email, mobile, departmentId, designation, salary, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [employeeCode, fullName, email, mobile || null, departmentId || null, designation || null, salary || 0.00, status || 'Active']
    );
    return result.insertId;
  },

  // Find all employees with filters and pagination
  findAll: async (filters = {}) => {
    const { page = 1, limit = 10 } = filters;
    const offset = (parseInt(page, 10) - 1) * parseInt(limit, 10);

    const { whereClause, params } = buildWhereClause(filters);

    const sql = `
      SELECT 
        e.id, 
        e.employeeCode, 
        e.fullName, 
        e.email, 
        e.mobile, 
        e.departmentId, 
        d.departmentName,
        e.designation, 
        e.salary, 
        e.status, 
        e.createdAt 
      FROM employees e
      LEFT JOIN departments d ON e.departmentId = d.id
      ${whereClause}
      ORDER BY e.id DESC
      LIMIT ? OFFSET ?
    `;

    // mysql2 needs limit and offset as numbers
    params.push(parseInt(limit, 10), offset);

    const [rows] = await db.query(sql, params);
    return rows;
  },

  // Count total matching employees for pagination metadata
  countAll: async (filters = {}) => {
    const { whereClause, params } = buildWhereClause(filters);

    const sql = `
      SELECT COUNT(*) as count 
      FROM employees e
      LEFT JOIN departments d ON e.departmentId = d.id
      ${whereClause}
    `;

    const [rows] = await db.query(sql, params);
    return rows[0].count;
  },

  // Find all for export (filters, no pagination limit)
  exportAll: async (filters = {}) => {
    const { whereClause, params } = buildWhereClause(filters);

    const sql = `
      SELECT 
        e.id, 
        e.employeeCode, 
        e.fullName, 
        e.email, 
        e.mobile, 
        d.departmentName,
        e.designation, 
        e.salary, 
        e.status, 
        e.createdAt 
      FROM employees e
      LEFT JOIN departments d ON e.departmentId = d.id
      ${whereClause}
      ORDER BY e.id DESC
    `;

    const [rows] = await db.query(sql, params);
    return rows;
  },

  // Find employee by ID with department details
  findById: async (id) => {
    const sql = `
      SELECT 
        e.id, 
        e.employeeCode, 
        e.fullName, 
        e.email, 
        e.mobile, 
        e.departmentId, 
        d.departmentName,
        e.designation, 
        e.salary, 
        e.status, 
        e.createdAt 
      FROM employees e
      LEFT JOIN departments d ON e.departmentId = d.id
      WHERE e.id = ?
    `;
    const [rows] = await db.query(sql, [id]);
    return rows[0] || null;
  },

  // Find by employee code (duplicate checks)
  findByEmployeeCode: async (code) => {
    const [rows] = await db.query(
      'SELECT id, employeeCode, email FROM employees WHERE employeeCode = ?',
      [code]
    );
    return rows[0] || null;
  },

  // Find by email (duplicate checks)
  findByEmail: async (email) => {
    const [rows] = await db.query(
      'SELECT id, employeeCode, email FROM employees WHERE email = ?',
      [email]
    );
    return rows[0] || null;
  },

  // Update employee
  update: async (id, data) => {
    const { employeeCode, fullName, email, mobile, departmentId, designation, salary, status } = data;
    const [result] = await db.query(
      `UPDATE employees SET 
        employeeCode = ?, 
        fullName = ?, 
        email = ?, 
        mobile = ?, 
        departmentId = ?, 
        designation = ?, 
        salary = ?, 
        status = ?
      WHERE id = ?`,
      [employeeCode, fullName, email, mobile || null, departmentId || null, designation || null, salary || 0.00, status || 'Active', id]
    );
    return result.affectedRows > 0;
  },

  // Update status (Active/Inactive)
  updateStatus: async (id, status) => {
    const [result] = await db.query(
      'UPDATE employees SET status = ? WHERE id = ?',
      [status, id]
    );
    return result.affectedRows > 0;
  },

  // Delete employee
  delete: async (id) => {
    const [result] = await db.query('DELETE FROM employees WHERE id = ?', [id]);
    return result.affectedRows > 0;
  }
};

module.exports = Employee;
