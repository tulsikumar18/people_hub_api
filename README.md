# 🚀 People Hub API

A robust **RESTful Employee & Department Management API** built with **Node.js**, **Express.js**, and **MySQL** following the **MVC Architecture**.

The application enables administrators to efficiently manage employees and departments, perform CRUD operations, search and filter employee records, generate dashboard analytics, and export employee data to CSV. It is designed with clean architecture, input validation, centralized error handling, and scalable backend practices.

---

# ✨ Features

## Employee Management
- Create Employee
- View All Employees
- Get Employee by ID
- Update Employee
- Delete Employee
- Update Employee Status

## Department Management
- Create Department
- View All Departments
- Update Department
- Delete Department
- Prevent deletion of departments containing employees

## Search & Filtering
- Employee Search
- Pagination
- Department Filter
- Status Filter
- Combined Filtering

## Dashboard Analytics
- Total Employees
- Total Departments
- Active Employees
- Inactive Employees
- Average Salary
- Employees Per Department

## Additional Features
- CSV Export
- Input Validation using Express Validator
- Global Error Handling
- MySQL Connection Pooling
- Environment Variable Configuration
- RESTful API Design
- Modular MVC Architecture

---

# 🛠 Tech Stack

### Backend
- Node.js
- Express.js

### Database
- MySQL
- mysql2

### Validation & Middleware
- express-validator
- dotenv
- cors
- helmet
- morgan

### Utilities
- csv-writer
- nodemon

---

# 📁 Project Structure

```
people-hub-api/
│
├── app.js
├── package.json
├── .env.example
├── README.md
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── departmentController.js
│   ├── employeeController.js
│   └── dashboardController.js
│
├── models/
│   ├── departmentModel.js
│   └── employeeModel.js
│
├── routes/
│   ├── departmentRoutes.js
│   ├── employeeRoutes.js
│   └── dashboardRoutes.js
│
├── middlewares/
│   ├── validation.js
│   └── errorHandler.js
│
├── utils/
│   └── csvExporter.js
│
├── sql/
│   ├── schema.sql
│   └── seed.sql
│
└── postman/
    └── PeopleHub.postman_collection.json
```

---

# 🖼️ Screenshots

### Database Schema & Data
![Database Schema](outputs/Schema.png)

### Department API Examples
![Create Department](outputs/img1.png)
*Create a new department successfully.*

![Duplicate Department Error](outputs/img2.png)
*Unique department validation prevents duplicates.*

![List & Update Departments](outputs/img3.png)
*Retrieve departments and update an existing department.*

![Department Delete Blocked](outputs/img4.png)
*The API prevents deletion of departments with active employees.*

![Department Deleted](outputs/img5.png)
*Successfully delete a department when no employees remain.*

### Employee API Examples
![Employee Validation Error](outputs/img6.png)
*Validation catches invalid employee payloads.*

![Create Employee](outputs/img7.png)
*Add a new employee successfully.*

![Duplicate Employee Code Error](outputs/img8.png)
*Employee code uniqueness validation.*

![Update Employee](outputs/img9.png)
*Update employee details successfully.*

### Export & Dashboard
![CSV Export](outputs/img10.png)
*Export filtered employee data to CSV.*

![Dashboard Analytics](outputs/img11.png)
*Fetch dashboard analytics for employees and departments.*

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/tulsikumar18/people_hub_api
```

Navigate into the project

```bash
cd people-hub-api
```

Install dependencies

```bash
npm install
```

---

# 🔧 Environment Variables

Create a `.env` file in the root directory and configure the following variables.

```env
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=people_hub
```

---

# 🗄 Database Setup

Create the database and import the SQL scripts.

```text
sql/schema.sql
```

followed by

```text
sql/seed.sql
```

These scripts will create the required tables and populate the database with sample departments and employees.

---

# ▶️ Running the Application

Development Mode

```bash
npm run dev
```

Production Mode

```bash
npm start
```

If everything is configured correctly, the server will run at

```
http://localhost:3000
```

---

# 📌 API Endpoints

## Departments

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/departments` | Create Department |
| GET | `/departments` | Get All Departments |
| PUT | `/departments/:id` | Update Department |
| DELETE | `/departments/:id` | Delete Department |

---

## Employees

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/employees` | Create Employee |
| GET | `/employees` | Get All Employees |
| GET | `/employees/:id` | Get Employee Details |
| PUT | `/employees/:id` | Update Employee |
| DELETE | `/employees/:id` | Delete Employee |
| PATCH | `/employees/:id/status` | Update Employee Status |

---

## Dashboard

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/dashboard` | Dashboard Analytics |

---

## CSV Export

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/employees/export` | Export Employee Data to CSV |

---

# 📊 API Features

- CRUD Operations
- RESTful API Design
- Search Functionality
- Pagination
- Department Filtering
- Status Filtering
- Combined Filters
- Dashboard Analytics
- CSV Export
- Validation
- Error Handling

---

# 📷 Screenshots

You can add screenshots here after running the project.

### Database Schema

_Add Screenshot_

---

### API Testing (Postman)

_Add Screenshot_

---

### Dashboard Response

_Add Screenshot_

---

### CSV Export

_Add Screenshot_

---

# 🔐 Validation

The application validates incoming requests using **Express Validator**.

Examples include:

- Duplicate Email Validation
- Duplicate Employee Code Validation
- Department Existence Validation
- Positive Salary Validation
- Mobile Number Validation
- Required Fields Validation

---

# ⚠ Error Handling

The application includes centralized error handling with meaningful API responses.

Example Success Response

```json
{
    "success": true,
    "message": "Employee created successfully",
    "data": {}
}
```

Example Error Response

```json
{
    "success": false,
    "message": "Email already exists"
}
```

---

# 📮 Postman Collection

A complete Postman Collection is included in the repository.

```
postman/
└── PeopleHub.postman_collection.json
```

Import the collection into Postman to test all available endpoints.

---

# 🚀 Future Improvements

- JWT Authentication
- Role-Based Access Control (RBAC)
- Swagger / OpenAPI Documentation
- Docker Support
- Unit & Integration Testing
- Logging with Winston
- CI/CD Pipeline
- Redis Caching

---

# 👨‍💻 Author

**Tulsi Kumar Yadav**

- GitHub: https://github.com/tulsikumar18
- LinkedIn: https://www.linkedin.com/in/tulsi-kumar-yadav-2b749627a

---

# 📄 License

This project is developed for educational and portfolio purposes.

Feel free to use and modify it for learning.