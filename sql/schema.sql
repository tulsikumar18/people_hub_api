-- Create Schema for People Hub API
CREATE DATABASE IF NOT EXISTS `people_hub`;
USE `people_hub`;

-- Table 1: departments
CREATE TABLE IF NOT EXISTS `departments` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `departmentName` VARCHAR(100) NOT NULL UNIQUE,
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table 2: employees
CREATE TABLE IF NOT EXISTS `employees` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `employeeCode` VARCHAR(20) UNIQUE NOT NULL,
  `fullName` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) UNIQUE NOT NULL,
  `mobile` VARCHAR(15) DEFAULT NULL,
  `departmentId` INT DEFAULT NULL,
  `designation` VARCHAR(100) DEFAULT NULL,
  `salary` DECIMAL(10,2) DEFAULT 0.00,
  `status` ENUM('Active','Inactive') DEFAULT 'Active',
  `createdAt` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`departmentId`) REFERENCES `departments`(`id`) ON DELETE RESTRICT
);
