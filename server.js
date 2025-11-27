const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory storage for students (replace with database in production)
let students = [];
let nextId = 1;

// Routes

// GET - Welcome route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Student Registration API' });
});

// GET - Get all students
app.get('/api/students', (req, res) => {
  res.json({
    success: true,
    count: students.length,
    data: students
  });
});

// GET - Get student by ID
app.get('/api/students/:id', (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  
  if (!student) {
    return res.status(404).json({
      success: false,
      message: 'Student not found'
    });
  }
  
  res.json({
    success: true,
    data: student
  });
});

// POST - Register a new student
app.post('/api/students', (req, res) => {
  const { name, email, age, course } = req.body;
  
  // Basic validation
  if (!name || !email || !age || !course) {
    return res.status(400).json({
      success: false,
      message: 'Please provide name, email, age, and course'
    });
  }
  
  // Check if email already exists
  const existingStudent = students.find(s => s.email === email);
  if (existingStudent) {
    return res.status(400).json({
      success: false,
      message: 'Student with this email already exists'
    });
  }
  
  const newStudent = {
    id: nextId++,
    name,
    email,
    age: parseInt(age),
    course,
    registeredAt: new Date().toISOString()
  };
  
  students.push(newStudent);
  
  res.status(201).json({
    success: true,
    message: 'Student registered successfully',
    data: newStudent
  });
});

// PUT - Update student information
app.put('/api/students/:id', (req, res) => {
  const studentIndex = students.findIndex(s => s.id === parseInt(req.params.id));
  
  if (studentIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Student not found'
    });
  }
  
  const { name, email, age, course } = req.body;
  
  // Update student
  if (name) students[studentIndex].name = name;
  if (email) students[studentIndex].email = email;
  if (age) students[studentIndex].age = parseInt(age);
  if (course) students[studentIndex].course = course;
  
  res.json({
    success: true,
    message: 'Student updated successfully',
    data: students[studentIndex]
  });
});

// DELETE - Delete a student
app.delete('/api/students/:id', (req, res) => {
  const studentIndex = students.findIndex(s => s.id === parseInt(req.params.id));
  
  if (studentIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Student not found'
    });
  }
  
  const deletedStudent = students.splice(studentIndex, 1);
  
  res.json({
    success: true,
    message: 'Student deleted successfully',
    data: deletedStudent[0]
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Student Registration API is running on http://localhost:${PORT}`);
});
