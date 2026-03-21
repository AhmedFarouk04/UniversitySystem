A robust, scalable, and fully functional RESTful API built for managing university systems and e-learning platforms. This backend service provides seamless handling of users, courses, and administrative operations using modern backend architecture.

## ✨ Features
- **Authentication & Authorization**: Secure login/signup with role-based access control (Admin, Instructor, Student) using JWT.
- **Modular Architecture**: Clean separation of concerns (Routes, Services, Models, Middlewares).
- **File Uploads**: Efficient handling of file and media uploads.
- **Security**: Request validation, error handling, and security middlewares.

## 📂 Project Structure
```text
📦 src
 ┣ 📂 config        # Environment variables and database configuration
 ┣ 📂 middlewares   # Custom middlewares (Auth, Error handling, Validation)
 ┣ 📂 models        # Database schemas (e.g., User, Course, Enrollment)
 ┣ 📂 routes        # API route definitions
 ┣ 📂 services      # Business logic and database operations
 ┣ 📂 uploads       # Static files and uploaded assets
 ┣ 📂 utils         # Utility functions and helpers
 ┣ 📜 auth.js       # Authentication logic
 ┣ 📜 server.js     # Entry point of the application
🚀 Getting Started
Prerequisites
Node.js installed on your local machine.

MongoDB (or your preferred database) running.

Installation
Clone the repository:

Bash

git clone [https://github.com/AhmedFarouk04/EduCore-API.git](https://github.com/AhmedFarouk04/EduCore-API.git)
Navigate to the project directory:

Bash

cd EduCore-API
Install dependencies:

Bash

npm install
Create a .env file in the root directory and add your environment variables (e.g., PORT, DB_URI, JWT_SECRET).

Start the development server:

Bash

npm run dev
🔗 API Endpoints (Example)
Auth: /api/v1/auth/login, /api/v1/auth/register

Users: /api/v1/users

Courses: /api/v1/courses
(Note: Full Postman/Swagger documentation can be linked here)
