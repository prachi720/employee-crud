# Task 2: Employee Management CRUD Application

A full-stack Employee Management web application built with **Node.js**, **Express.js**, **MySQL**, and **Vanilla JavaScript**, supporting full Create, Read, Update, and Delete (CRUD) operations through a RESTful API.

# \## Google Drive
# \- \*\*Drive Link:\*\* \[https://drive.google.com/drive/folders/1j4GAC-MBxiF1KZyFhqInmhS9qIk2uwT1?usp=sharing]

## Tech Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (Fetch API)
- **Backend:** Node.js, Express.js
- **Database:** MySQL (`employee_portal` via XAMPP / phpMyAdmin)
- **API Testing:** Thunder Client (`Task2-Employee-API.json`)

## Setup & Run Instructions
1. **Clone the Repository:**
   ```bash
   git clone <your-task2-github-repo-url>
   cd task2-employee-crud
   ```
2. **Import the Database Schema:**
   - Open **XAMPP Control Panel** and start **Apache** and **MySQL**.
   - Go to `http://localhost/phpmyadmin`, create the `employee_portal` database, and import `schema.sql`.
3. **Configure Environment Variables:**
   Create a `.env` file in the project root:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=employee_portal
   ```
4. **Install Dependencies & Start the Server:**
   ```bash
   npm install
   node server.js
   ```
5. **Access the App:** Open `http://localhost:5000` in your browser.

## REST API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/employees` | Create a new employee record |
| `GET` | `/api/employees` | Fetch all employee records |
| `PUT` | `/api/employees/:id` | Update an existing employee by ID |
| `DELETE` | `/api/employees/:id` | Delete an employee record by ID |

### Sample JSON Request Body (`POST` / `PUT`)
```json
{
  "name": "Priya Nair",
  "department": "Engineering",
  "role": "Backend Developer",
  "salary": 72000.00,
  "join_date": "2026-01-15"
}
```

## Key Features
- **Complete CRUD Workflow:** Add, view, edit (with pre-filled form fields), and delete employee records.
- **Search & Filter:** Instantly filter employees by name, department, or role.
- **Safe Deletion:** Confirmation prompt before removing records from MySQL.
