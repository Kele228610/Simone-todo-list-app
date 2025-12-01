# TODO List -

A todo list web application for managing your daily tasks efficiently. This project includes both a modern frontend interface and a Node.js/Express backend API.

## Features

- ✅ **Create Tasks** - Add tasks with title, description, due date, and time
- 📝 **Edit Tasks** - Update task details anytime
- 🗑️ **Delete Tasks** - Remove completed or unwanted tasks
- ✓ **Mark Complete** - Check off tasks as you complete them
- 🔍 **Filter Tasks** - View tasks by status (All, Completed, Overdue)
- ⏰ **Overdue Tracking** - Automatic detection of overdue tasks
- 🌙 **Dark Mode** - Toggle between light and dark themes
- 💾 **Server Storage** - All tasks are stored on the backend server
- 📱 **Responsive Design** - Works on desktop and mobile devices

## Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Custom styling with responsive design
- **Vanilla JavaScript** - Fetch API for server communication
- **Fonts** - Google Fonts (Bad Script, Dancing Script)

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **CORS** - Cross-Origin Resource Sharing support

## Project Structure

```
.
├── package.json          # Project dependencies and scripts
├── README.md            # This file
├── public/              # Frontend files (served by Express)
│   ├── index.html       # Main HTML page
│   ├── app.js           # Frontend JavaScript logic
│   ├── style.css        # Styling
│   └── Assets/          # Images and static assets
└── server/
    └── server.js        # Express backend server
```

## Installation

1. **Clone or download the project**
   ```bash
   cd "My TODO"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## Usage

### Start the Server

**Development mode** (with auto-reload):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

The server will run on `http://localhost:5000`

### Access the Application

Open your browser and navigate to:
```
http://localhost:5000
```

## API Endpoints

All API endpoints are under `/api/todos`

### GET /api/todos
Retrieve all tasks
- **Method**: GET
- **Response**: Array of todo objects
- **Example**: `GET http://localhost:5000/api/todos`

### POST /api/todos
Create a new task
- **Method**: POST
- **Body**:
  ```json
  {
    "title": "Task title",
    "description": "Optional description",
    "dueDate": "2024-12-15",
    "dueTime": "14:30"
  }
  ```
- **Response**: Created todo object with auto-generated ID

### PUT /api/todos/:id
Update an existing task
- **Method**: PUT
- **Parameters**: `id` - Task ID
- **Body** (any of the following fields):
  ```json
  {
    "title": "Updated title",
    "description": "Updated description",
    "dueDate": "2024-12-15",
    "dueTime": "14:30",
    "completed": true
  }
  ```
- **Response**: Updated todo object

### DELETE /api/todos/:id
Delete a task
- **Method**: DELETE
- **Parameters**: `id` - Task ID
- **Response**: Confirmation message and deleted todo object

## Task Object Structure

```javascript
{
  id: 1,                              // Unique identifier
  title: "Buy groceries",             // Task title (required)
  description: "Milk, eggs, bread",   // Optional description
  dueDate: "2024-12-15",              // Due date (required, format: YYYY-MM-DD)
  dueTime: "14:30",                   // Due time (required, format: HH:MM)
  completed: false,                   // Completion status
  createdAt: "2024-12-01T10:00:00Z"   // ISO timestamp
}
```

## Features Explained

### Task Filtering
- **All**: Shows all tasks
- **Completed**: Shows only completed tasks
- **Overdue**: Shows tasks past their due date and time that aren't completed

### Dark Mode
Click the theme toggle button (🌙/☀️) in the top-right corner to switch between light and dark modes. Your preference is saved in browser localStorage.

### Toast Notifications
The app displays success and error messages using toast notifications that auto-dismiss after 3 seconds.

## Dependencies

```json
{
  "cors": "^2.8.5",
  "express": "^5.1.0"
}
```

## Scripts

- `npm start` - Start the server in production mode
- `npm run dev` - Start the server in development mode with file watching

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6 JavaScript support required
- LocalStorage API support required for dark mode preference

## Notes

- Tasks are stored in-memory on the server and will be reset when the server restarts
- To persist data long-term, consider integrating a database (MongoDB, PostgreSQL, etc.)
- Form validation is performed both on the frontend and backend for security

## License

ISC

## Author

Created as a full-stack TODO application project.


**Enjoy organizing your tasks!** 🎯
