# Student Registration API

A simple REST API for student registration built with Node.js and Express.

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The API will run on `http://localhost:3000`

## API Endpoints

### GET /
- Welcome message

### GET /api/students
- Get all registered students
- Response: Array of student objects

### GET /api/students/:id
- Get a specific student by ID
- Response: Student object

### POST /api/students
- Register a new student
- Request body:
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "age": 20,
    "course": "Computer Science"
  }
  ```
- Response: Created student object

### PUT /api/students/:id
- Update student information
- Request body: Any combination of name, email, age, course
- Response: Updated student object

### DELETE /api/students/:id
- Delete a student
- Response: Deleted student object

## Example Usage

### Register a student:
```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","age":20,"course":"Computer Science"}'
```

### Get all students:
```bash
curl http://localhost:3000/api/students
```

### Get student by ID:
```bash
curl http://localhost:3000/api/students/1
```

### Update a student:
```bash
curl -X PUT http://localhost:3000/api/students/1 \
  -H "Content-Type: application/json" \
  -d '{"course":"Data Science"}'
```

### Delete a student:
```bash
curl -X DELETE http://localhost:3000/api/students/1
```

## Features

- ✅ Create (Register) new students
- ✅ Read (Get) all students or by ID
- ✅ Update student information
- ✅ Delete students
- ✅ Email validation (no duplicates)
- ✅ Input validation
- ✅ RESTful API design

## Note

This API uses in-memory storage. Data will be lost when the server restarts. For production use, integrate with a database like MongoDB, PostgreSQL, or MySQL.
