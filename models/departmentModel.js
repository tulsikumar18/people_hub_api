const db = require('../config/db');

const Department = {
  // Create a new department
  create: async (departmentName) => {
    const [result] = await db.query(
      'INSERT INTO departments (departmentName) VALUES (?)',
      [departmentName]
    );
    return result.insertId;
  },

  // Get all departments
  findAll: async () => {
    const [rows] = await db.query(
      'SELECT id, departmentName, createdAt FROM departments ORDER BY departmentName ASC'
    );
    return rows;
  },

  // Find department by ID
  findById: async (id) => {
    const [rows] = await db.query(
      'SELECT id, departmentName, createdAt FROM departments WHERE id = ?',
      [id]
    );
    return rows[0] || null;
  },

  // Find department by name (case-insensitive duplicate check)
  findByName: async (name) => {
    const [rows] = await db.query(
      'SELECT id, departmentName, createdAt FROM departments WHERE LOWER(departmentName) = LOWER(?)',
      [name]
    );
    return rows[0] || null;
  },

  // Update a department
  update: async (id, departmentName) => {
    const [result] = await db.query(
      'UPDATE departments SET departmentName = ? WHERE id = ?',
      [departmentName, id]
    );
    return result.affectedRows > 0;
  },

  // Delete a department
  delete: async (id) => {
    const [result] = await db.query(
      'DELETE FROM departments WHERE id = ?',
      [id]
    );
    return result.affectedRows > 0;
  },

  // Check if department has employees associated with it
  hasEmployees: async (id) => {
    const [rows] = await db.query(
      'SELECT COUNT(*) as count FROM employees WHERE departmentId = ?',
      [id]
    );
    return rows[0].count > 0;
  }
};

module.exports = Department;
