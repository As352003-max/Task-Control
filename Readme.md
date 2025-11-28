
# Task-Control

## Project Overview
Task-Control is a full-stack application with separate backend and frontend components. It provides a complete task management system with real-time synchronization between client and server.

## Backend

### Setup
```bash
cd backend
npm install
npm start
```

### Technologies
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB/PostgreSQL
- **API Architecture**: RESTful endpoints with JSON responses

### Environment Variables
Create a `.env` file in the backend root:
```
PORT=5000
DATABASE_URL=your_database_url
NODE_ENV=development
JWT_SECRET=your_secret_key
```

### API Endpoints
- `GET /api/tasks` - Fetch all tasks with pagination
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update task details
- `DELETE /api/tasks/:id` - Delete a task
- `GET /api/tasks/:id` - Fetch a single task by ID

### Testing
```bash
npm test
```

---

## Frontend

### Setup
```bash
cd frontend
npm install
npm start
```

### Technologies
- **Framework**: React 18+
- **State Management**: Redux Toolkit or Context API
- **Styling**: Tailwind CSS or CSS Modules
- **HTTP Client**: Axios

### Features
- Responsive task dashboard
- Create, edit, and delete tasks
- Task filtering and sorting
- Real-time updates via WebSocket
- User authentication UI

### Build & Deployment
```bash
npm run build
npm run serve
```

---

