# Student Management System

A full-stack web application for managing student records. The application allows users to add, view, update, and delete student information through a React-based interface, with data stored in MongoDB.

## Project Overview

The Student Management System is designed to simplify student record management. It provides a web interface to maintain student details and communicates with a backend REST API to store and retrieve information from MongoDB.

## Features

- View student records.
- Add new students.
- Update existing student information.
- Delete student records.
- Store student data in MongoDB Atlas.
- REST API integration between frontend and backend.
- Error handling for invalid data and duplicate records.
- Responsive web application interface.

## Technology Stack

### Frontend
- React 19
- JavaScript
- Vite 6
- CSS

### Backend
- Node.js
- Express.js 5
- Mongoose 8
- REST API
- CORS
- dotenv

### Database
- MongoDB Atlas

### Deployment
- Render (Frontend Static Site)
- Render (Backend Web Service)

## Project Structure

```text
student_management/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── routes/
│   │   └── studentRoutes.js
│   ├── models/
│   │   └── Student.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── src/
│   ├── components/
│   ├── hooks/
│   │   └── useStudents.js
│   ├── App.jsx
│   └── main.jsx
│
├── .env.production
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

*Note: Folder names above illustrate the project organization; adjust them if your actual filenames differ.*

## Student Information

The application manages the following student details:

| Field | Description |
|---|---|
| Roll Number | Unique student roll number |
| Name | Student name |
| Email | Student email address |
| Phone | Contact number |
| Date of Birth | Student date of birth |
| Gender | Gender |
| Course | Enrolled course |
| Year | Academic year |
| CGPA | Grade point average |
| Address | Student address |

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/kavin553/student_management.git
```

```bash
cd student_management
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Configure Frontend Environment

Create a `.env.production` file in the project root:

```env
VITE_API_URL=https://student-management-api-iys0.onrender.com
```

For local development, the Vite proxy can route `/api` requests to the backend.

### 4. Install Backend Dependencies

```bash
cd backend
npm install
```

### 5. Configure Backend Environment

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the MongoDB connection string with your own MongoDB Atlas connection string.

**Important:** Never upload your actual `.env` file or database credentials to GitHub.

### 6. Start the Backend

From the backend directory:

```bash
npm run dev
```

The backend will run on:

```text
http://localhost:5000
```

### 7. Start the Frontend

Open another terminal in the project root:

```bash
npm run dev
```

The frontend will run on the Vite development URL, usually:

```text
http://localhost:5173
```

## API Documentation

**Base URL (Local):**

```text
http://localhost:5000/api/students
```

**Base URL (Production):**

```text
https://student-management-api-iys0.onrender.com/api/students
```

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all students |
| GET | `/api/students/:id` | Retrieve a student by ID |
| POST | `/api/students` | Create a new student |
| PUT | `/api/students/:id` | Update student details |
| DELETE | `/api/students/:id` | Delete a student |

### Example: Get All Students

```http
GET /api/students
```

### Example: Add a Student

```http
POST /api/students
Content-Type: application/json
```

```json
{
  "rollNo": "STU102",
  "name": "John",
  "email": "john@gmail.com",
  "phone": "9876543210",
  "dob": "2005-05-15",
  "gender": "Male",
  "course": "Computer Science",
  "year": "2",
  "cgpa": 8.5,
  "address": "Chennai"
}
```

## Deployment

The application is deployed using Render.

### Frontend Deployment

- Service Type: Static Site
- Repository: GitHub
- Build Command:

```bash
npm install && npm run build
```

- Publish Directory:

```text
dist
```

- Environment Variable:

```env
VITE_API_URL=https://student-management-api-iys0.onrender.com
```

### Backend Deployment

- Service Type: Web Service
- Root Directory: `backend`
- Build Command:

```bash
npm install
```

- Start Command:

```bash
npm start
```

- Environment Variables:

```env
PORT=10000
MONGODB_URI=your_mongodb_connection_string
```

Render provides the production port automatically, so the backend should use `process.env.PORT`.

### Database Configuration

The application uses MongoDB Atlas to store student records.

1. Create a MongoDB Atlas cluster.
2. Create a database user.
3. Configure network access.
4. Add the MongoDB connection string to the backend environment variables.
5. Deploy or restart the backend service.

## Error Handling

The backend handles common API errors, including:

- Duplicate email or roll number.
- Invalid student information.
- Invalid student ID.
- Server errors.

## Future Enhancements

- Student authentication and authorization.
- Admin dashboard.
- Search and filter students.
- Pagination.
- Export student records to PDF or Excel.
- Student profile image upload.
- Improved analytics and reports.

## License

This project is licensed under the MIT License.

## Author

**Kavin**

GitHub: https://github.com/kavin553

---

⭐ If you find this project useful, consider giving the repository a star!
