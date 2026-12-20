To-Do List Application

Project Overview

The To-Do List Application is a full-stack web application developed to help users organize and manage their daily tasks. Users can create an account, log in, add new tasks, view existing tasks, edit task details, mark tasks as completed or pending, and delete tasks.

The application is developed using React and Vite for the frontend, Node.js and Express.js for the backend, and MongoDB for database management. JWT authentication is used to secure access to protected application features.

Technologies Used

Frontend

React.js

Vite

Axios

React Router

CSS

Backend

Node.js

Express.js

MongoDB

Mongoose

JSON Web Token (JWT)

bcryptjs

Main Features

User Registration – Allows new users to create an account.

User Login – Allows registered users to log in securely.

Authentication – Uses JWT to protect application routes.

Create Tasks – Allows users to add tasks with a title, description, and due date.

Read Tasks – Displays saved tasks and task summary information.

Edit Tasks – Allows users to update existing task details.

Delete Tasks – Allows users to remove tasks.

Mark as Complete – Allows users to mark tasks as completed or pending.

Dashboard – Displays total tasks, completed tasks, and remaining tasks.

Project Structure

ToDoApp/
│
├── Server/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
│
└── todo-ui/
    ├── src/
    │   ├── api/
    │   ├── context/
    │   ├── pages/
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    └── package.json

Installation and Setup

1. Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_URL

2. Backend Setup

Open the Server folder:

cd Server
npm install

Create a .env file inside the Server folder and configure the required environment variables:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
UI_URL=http://localhost:5173

Start the backend server:

npm start

3. Frontend Setup

Open another terminal and navigate to the frontend folder:

cd todo-ui
npm install

Create a .env file in the todo-ui folder:

VITE_API_BASE_URL=http://localhost:5000/api

Start the frontend application:

npm run dev

Open the local URL provided by Vite in your browser.

Environment Configuration

The application requires environment variables for the MongoDB connection, JWT authentication, and frontend API configuration.

Note: Do not upload actual database credentials, JWT secrets, or other sensitive information to GitHub. Use placeholder values in documentation and keep .env files excluded through .gitignore.

Author

Student Name: Urmila Guragain

University: International American University (IAU)

Course: CSE 230 – Web Design and Development

Project Purpose

This project was developed as part of the CSE 230 Web Design and Development course to gain practical experience in full-stack web development, REST API implementation, database management, authentication, and CRUD operations.
