CREATE DATABASE IF NOT EXISTS employee_portal;
USE employee_portal;

CREATE TABLE IF NOT EXISTS employees (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  department VARCHAR(100) NOT NULL,
  role VARCHAR(100) NOT NULL,
  salary DECIMAL(10, 2) NOT NULL,
  join_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO employees (name, department, role, salary, join_date) VALUES
('Rohan Patel', 'Engineering', 'Full Stack Developer', 75000.00, '2024-03-15'),
('Sneha Shah', 'Human Resources', 'HR Manager', 65000.00, '2023-11-01'),
('Amit Verma', 'Design', 'UI/UX Designer', 60000.00, '2025-01-10');
