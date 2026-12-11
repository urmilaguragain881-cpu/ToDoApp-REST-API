ToDoApp – REST API

1. Project Description

ToDoApp is a REST API-based application developed to manage daily tasks. It allows users to create, retrieve, update and delete tasks using standard HTTP methods.

The backend is developed using Node.js and Express.js, while MongoDB is used to store task information. Mongoose is used to define the task schema, apply validation rules and interact with the database. Postman is used to test the API endpoints and verify their responses.

2. Technologies Used

Node.js – JavaScript runtime environment.

Express.js – Backend web framework.

MongoDB – NoSQL database for storing task information.

Mongoose – Object Data Modeling (ODM) library.

Postman – API testing tool.

Visual Studio Code – Code editor.

3. Project Structure

ToDoApp/
│
├── Server/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── .env
│   ├── .gitignore
│   ├── server.js
│   └── package.json
│
└── README.md

4. Installation and Setup

Step 1: Clone the Repository

git clone YOUR_GITHUB_REPOSITORY_URL

Step 2: Navigate to the Server Folder

cd ToDoApp/Server

Step 3: Install Dependencies

npm install

Step 4: Configure Environment Variables

Create a .env file inside the Server folder and add your MongoDB connection string:

MONGO_URI=mongodb://localhost:27017/tasksdb

Use your own MongoDB connection string if you are using MongoDB Atlas.

Step 5: Start the Server

npm run dev

The server runs at:

http://localhost:5000

5. Database Configuration

The application uses MongoDB to store task information.

Database Name: tasksdb

Collection Name: tasks

Each task contains the following fields:

_id

title

isActive

description

isCompleted

dueDate

createdAt

updatedAt

MongoDB Compass can be used to view and manage the stored task documents.

6. API Endpoints

Base URL:

http://localhost:5000/api/tasks


7. Sample JSON Requests

Create a Task (POST)

{
  "title": "Complete REST API Assignment",
  "description": "Develop and test To-Do List API",
  "isActive": true,
  "isCompleted": false,
  "dueDate": "2026-12-20"
}

Update a Task (PUT)

{
  "title": "Complete REST API Assignment",
  "description": "Finish the project",
  "isActive": true,
  "isCompleted": true
}

8. Error Handling and Validation

The application includes input validation and centralized error handling.

Task title is required.

Empty task titles are not accepted.

Task titles cannot exceed 100 characters.

Invalid isActive filter values return HTTP 400 Bad Request.

A 404 response is returned when a requested task is not found.

Unexpected server errors are handled through centralized error-handling middleware and return HTTP 500 Internal Server Error.

9. API Testing

Postman is used to test the REST API endpoints and verify their responses.

The testing includes:

Creating individual and multiple tasks.

Retrieving all tasks.

Retrieving active tasks.

Retrieving inactive tasks.

Testing invalid filter values.

Retrieving individual tasks using their IDs.

Testing missing task responses.

Updating existing tasks.

Deleting selected tasks.

Testing internal server error handling.

10. Running the Project

Make sure MongoDB is running before starting the application.

Open the terminal inside the Server folder and execute:

npm run dev

The application connects to MongoDB and starts the Express server on port 5000.

11. Author

Project Name: ToDoApp – REST API

Developed By: Urmila Guragain

Project Type: Backend REST API Development

Technologies: Node.js, Express.js, MongoDB, Mongoose and Postman