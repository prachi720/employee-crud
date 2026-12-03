const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// MySQL Connection Pool
const db = mysql.createPool({
  host: '127.0.0.1',
  user: 'root',
  password: '', // <-- CHANGE THIS TO YOUR MYSQL PASSWORD
  database: 'employee_portal'
});

// Test DB connection
db.getConnection((err, connection) => {
  if (err) {
    console.error('Database connection failed:', err.message);
  } else {
    console.log('Connected to MySQL database: employee_portal');
    connection.release();
  }
});

// 1. READ: Get all employees
app.get('/api/employees', (req, res) => {
  const sql = 'SELECT * FROM employees ORDER BY id DESC';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: 'Failed to fetch employees' });
    res.json(results);
  });
});

// 2. CREATE: Add a new employee
app.post('/api/employees', (req, res) => {
  const { name, department, role, salary, join_date } = req.body;

  // Backend Input Validation
  if (!name || !department || !role || !salary || !join_date || Number(salary) <= 0) {
    return res.status(400).json({ error: 'All fields are required and salary must be greater than 0.' });
  }

  const sql = 'INSERT INTO employees (name, department, role, salary, join_date) VALUES (?, ?, ?, ?, ?)';
  db.query(sql, [name.trim(), department.trim(), role.trim(), salary, join_date], (err, result) => {
    if (err) return res.status(500).json({ error: 'Failed to add employee' });
    res.status(201).json({ id: result.insertId, name, department, role, salary, join_date });
  });
});

// 3. UPDATE: Edit an existing employee
app.put('/api/employees/:id', (req, res) => {
  const { id } = req.params;
  const { name, department, role, salary, join_date } = req.body;

  if (!name || !department || !role || !salary || !join_date || Number(salary) <= 0) {
    return res.status(400).json({ error: 'All fields are required and salary must be greater than 0.' });
  }

  const sql = 'UPDATE employees SET name = ?, department = ?, role = ?, salary = ?, join_date = ? WHERE id = ?';
  db.query(sql, [name.trim(), department.trim(), role.trim(), salary, join_date, id], (err, result) => {
    if (err) return res.status(500).json({ error: 'Failed to update employee' });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Employee not found' });
    res.json({ message: 'Employee updated successfully' });
  });
});

// 4. DELETE: Remove an employee
app.delete('/api/employees/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM employees WHERE id = ?';
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: 'Failed to delete employee' });
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Employee not found' });
    res.json({ message: 'Employee deleted successfully' });
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
