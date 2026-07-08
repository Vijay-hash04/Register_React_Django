# 🚀 User Registration System using React & Django

A simple and responsive **User Registration System** built using **React.js** for the frontend and **Django REST Framework** for the backend. The application allows users to register with a unique username and password while validating duplicate usernames before creating an account.

This project demonstrates how a modern frontend communicates with a Django REST API, making it a great beginner-to-intermediate full-stack project.

---

# 📌 Project Overview

The application consists of two parts:

* **Frontend:** Developed using React and Vite to provide a fast, responsive user interface.
* **Backend:** Developed using Django REST Framework to process registration requests and store user information securely.

When a user submits the registration form, the frontend sends the data to the Django API. The backend validates the request, checks whether the username already exists, and creates a new user if everything is valid.

---

# ✨ Features

* User Registration
* Duplicate Username Validation
* REST API Integration
* Responsive User Interface
* React Frontend
* Django Backend
* Fast API Communication using Axios
* Beginner-Friendly Project Structure
* Clean and Simple Code

---

# 🛠️ Technologies Used

### Frontend

* React.js
* Vite
* Axios
* React Router DOM
* HTML5
* CSS3
* JavaScript (ES6)

### Backend

* Python
* Django
* Django REST Framework

### Database

* SQLite (Default Django Database)

---

# 📂 Project Structure

```
Register_React_Django
│
├── frontend
│   ├── src
│   ├── public
│   ├── package.json
│   └── ...
│
├── backend
│   ├── accounts
│   ├── backend
│   ├── manage.py
│   └── ...
│
└── README.md
```

---

# ⚙️ How It Works

1. User enters a username and password.
2. React sends the data to the Django REST API.
3. Django checks whether the username already exists.
4. If the username is available:

   * A new user account is created.
   * A success message is returned.
5. If the username already exists:

   * An error message is displayed.

---

# 📡 API Endpoint

### Register User

**POST**

```
/register/
```

### Request Body

```json
{
  "username": "john123",
  "password": "password123"
}
```

### Success Response

```json
{
  "message": "User Registered Successfully"
}
```

### Error Response

```json
{
  "message": "Username already exists"
}
```

---

# 💻 Installation Guide

## Clone the Repository

```bash
git clone https://github.com/your-username/your-repository.git
```

## Navigate to the Project

```bash
cd your-repository

## Backend Setup

Navigate to the backend folder.

```bash
cd backend
```

Create a virtual environment.

```bash
python -m venv venv
```

Activate the virtual environment.

### Windows

```bash
venv\Scripts\activate
```

### Linux / macOS

```bash
source venv/bin/activate
```

Install the required packages.

```bash
pip install django djangorestframework
```

Apply database migrations.

```bash
python manage.py migrate
```

Run the Django server.

```bash
python manage.py runserver
```

Backend will run at:

```
http://127.0.0.1:8000/
```

---

## Frontend Setup

Open a new terminal.

Navigate to the frontend folder.

```bash
cd frontend
```

Install dependencies.

```bash
npm install
```

Start the development server.

```bash
npm run dev
```

Frontend will run at:

```
http://localhost:5173/
```

# 🧪 Testing

Try registering:

* A new username → Registration Successful
* An existing username → Username already exists

---

# 🚀 Future Improvements

* User Login
* JWT Authentication
* Password Validation
* Email Verification
* Forgot Password
* User Profile
* Responsive Dashboard
* Dark Mode
* Input Validation
* Password Encryption Enhancements

---

# 🎯 Learning Outcomes

This project helped in understanding:

* React Components
* API Communication using Axios
* Django REST Framework
* User Registration Workflow
* REST APIs
* Frontend and Backend Integration
* Form Handling
* Error Handling
* Database Operations

---


