USE `people_hub`;

-- Insert sample departments
INSERT INTO `departments` (`id`, `departmentName`) VALUES
(1, 'HR'),
(2, 'Finance'),
(3, 'Engineering'),
(4, 'Marketing'),
(5, 'Operations')
ON DUPLICATE KEY UPDATE `departmentName` = VALUES(`departmentName`);

-- Insert 25 random employees
INSERT INTO `employees` (`id`, `employeeCode`, `fullName`, `email`, `mobile`, `departmentId`, `designation`, `salary`, `status`) VALUES
(1, 'EMP001', 'Alice Johnson', 'alice.j@peoplehub.com', '9876543210', 3, 'Senior Software Engineer', 125000.00, 'Active'),
(2, 'EMP002', 'Bob Smith', 'bob.s@peoplehub.com', '9876543211', 3, 'Software Engineer II', 95000.00, 'Active'),
(3, 'EMP003', 'Charlie Brown', 'charlie.b@peoplehub.com', '9876543212', 1, 'HR Manager', 85000.00, 'Active'),
(4, 'EMP004', 'Diana Prince', 'diana.p@peoplehub.com', '9876543213', 2, 'Financial Analyst', 78000.00, 'Active'),
(5, 'EMP005', 'Evan Wright', 'evan.w@peoplehub.com', '9876543214', 4, 'Marketing Lead', 90000.00, 'Active'),
(6, 'EMP006', 'Fiona Gallagher', 'fiona.g@peoplehub.com', '9876543215', 5, 'Operations Coordinator', 65000.00, 'Active'),
(7, 'EMP007', 'George Clark', 'george.c@peoplehub.com', '9876543216', 3, 'QA Automation Engineer', 80000.00, 'Active'),
(8, 'EMP008', 'Hannah Abbott', 'hannah.a@peoplehub.com', '9876543217', 1, 'Talent Acquisition Specialist', 60000.00, 'Active'),
(9, 'EMP009', 'Ian Malcolm', 'ian.m@peoplehub.com', '9876543218', 2, 'Senior Accountant', 88000.00, 'Active'),
(10, 'EMP010', 'Julia Roberts', 'julia.r@peoplehub.com', '9876543219', 4, 'SEO Specialist', 55000.00, 'Inactive'),
(11, 'EMP011', 'Kevin Bacon', 'kevin.b@peoplehub.com', '9876543220', 5, 'Operations Manager', 105000.00, 'Active'),
(12, 'EMP012', 'Laura Croft', 'laura.c@peoplehub.com', '9876543221', 3, 'Security Engineer', 115000.00, 'Active'),
(13, 'EMP013', 'Michael Scott', 'michael.s@peoplehub.com', '9876543222', 5, 'Regional Manager', 95000.00, 'Active'),
(14, 'EMP014', 'Nancy Drew', 'nancy.d@peoplehub.com', '9876543223', 4, 'Content Writer', 50000.00, 'Active'),
(15, 'EMP015', 'Oscar Martinez', 'oscar.m@peoplehub.com', '9876543224', 2, 'Chief Financial Officer', 175000.00, 'Active'),
(16, 'EMP016', 'Pam Beesly', 'pam.b@peoplehub.com', '9876543225', 1, 'Office Administrator', 48000.00, 'Active'),
(17, 'EMP017', 'Quentin Tarantino', 'quentin.t@peoplehub.com', '9876543226', 4, 'Creative Director', 130000.00, 'Active'),
(18, 'EMP018', 'Rachel Green', 'rachel.g@peoplehub.com', '9876543227', 4, 'Fashion Consultant', 70000.00, 'Inactive'),
(19, 'EMP019', 'Steve Rogers', 'steve.r@peoplehub.com', '9876543228', 5, 'Operations Supervisor', 75000.00, 'Active'),
(20, 'EMP020', 'Tony Stark', 'tony.s@peoplehub.com', '9876543229', 3, 'Principal Architect', 250000.00, 'Active'),
(21, 'EMP021', 'Ursula Buffay', 'ursula.b@peoplehub.com', '9876543230', 1, 'HR Intern', 35000.00, 'Inactive'),
(22, 'EMP022', 'Victor Frankenstein', 'victor.f@peoplehub.com', '9876543231', 3, 'R&D Director', 180000.00, 'Active'),
(23, 'EMP023', 'Wendy Darling', 'wendy.d@peoplehub.com', '9876543232', 2, 'Billing Specialist', 52000.00, 'Active'),
(24, 'EMP024', 'Xavier Charles', 'xavier.c@peoplehub.com', '9876543233', 3, 'DevOps Engineer', 100000.00, 'Active'),
(25, 'EMP025', 'Yolanda Adams', 'yolanda.a@peoplehub.com', '9876543234', 5, 'Logistics Lead', 67000.00, 'Active')
ON DUPLICATE KEY UPDATE 
  `employeeCode` = VALUES(`employeeCode`),
  `fullName` = VALUES(`fullName`),
  `email` = VALUES(`email`),
  `mobile` = VALUES(`mobile`),
  `departmentId` = VALUES(`departmentId`),
  `designation` = VALUES(`designation`),
  `salary` = VALUES(`salary`),
  `status` = VALUES(`status`);
