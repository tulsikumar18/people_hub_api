const { createObjectCsvStringifier } = require('csv-writer');

/**
 * Converts a list of employee records to a CSV string.
 * @param {Array} employees - Array of employee objects from database.
 * @returns {String} CSV formatted string.
 */
const exportEmployeesToCSV = (employees) => {
  const csvStringifier = createObjectCsvStringifier({
    header: [
      { id: 'employeeCode', title: 'Employee Code' },
      { id: 'fullName', title: 'Full Name' },
      { id: 'email', title: 'Email' },
      { id: 'mobile', title: 'Mobile' },
      { id: 'departmentName', title: 'Department' },
      { id: 'designation', title: 'Designation' },
      { id: 'salary', title: 'Salary' },
      { id: 'status', title: 'Status' },
      { id: 'createdAt', title: 'Created At' }
    ]
  });

  // Map rows to match headers and format attributes (like dates, nulls)
  const formattedEmployees = employees.map(emp => ({
    employeeCode: emp.employeeCode || '',
    fullName: emp.fullName || '',
    email: emp.email || '',
    mobile: emp.mobile || '',
    departmentName: emp.departmentName || 'N/A',
    designation: emp.designation || '',
    salary: emp.salary ? Number(emp.salary).toFixed(2) : '0.00',
    status: emp.status || 'Active',
    createdAt: emp.createdAt ? new Date(emp.createdAt).toISOString().replace('T', ' ').substring(0, 19) : ''
  }));

  const headerString = csvStringifier.getHeaderString();
  const recordsString = csvStringifier.stringifyRecords(formattedEmployees);

  return headerString + recordsString;
};

module.exports = {
  exportEmployeesToCSV
};
