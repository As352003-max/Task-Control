# Mission Control Dashboard - Backend

This repository contains the backend services for the Mission Control Dashboard application. It handles user authentication, mission data management, and provides a RESTful API for the frontend.

---

## 🚀 Features

- **User Authentication:** Secure registration and login using JWT and bcrypt.
- **User Management:** Basic user profile management.
- **Mission Management:** (Planned) Endpoints for creating, reading, updating, and deleting missions.
- **Database Integration:** MongoDB with Mongoose ODM.
- **RESTful API:** Well-defined endpoints for frontend integration.

---

## 🛠️ Technologies Used

- **Node.js:** JavaScript runtime.
- **Express.js:** Web framework for Node.js.
- **Mongoose:** MongoDB ODM.
- **MongoDB Atlas:** Cloud-hosted NoSQL database.
- **JWT:** Secure authentication.
- **bcryptjs:** Password hashing.
- **dotenv:** Environment variable management.
- **cors:** Cross-Origin Resource Sharing.
- **nodemon:** Auto-restarts during development.

---

## 📋 Prerequisites

- **Node.js:** v14 or higher (v20.x recommended). [Download Node.js](https://nodejs.org/)
- **npm** or **Yarn:** Comes with Node.js.
- **MongoDB Atlas Account** or local MongoDB instance. [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

---

## ⚙️ Installation

1. **Clone the repository:**
    ```sh
    git clone https://github.com/your-username/mission-control-dashboard.git
    ```
    Replace with your actual repository URL.

2. **Navigate to the backend directory:**
    ```sh
    cd mission-control-dashboard/Backend
    ```

3. **Install dependencies:**
    ```sh
    npm install
    # or
    yarn install
    ```

4. **Set up environment variables:**
    - Create a `.env` file in the `Backend` directory:
      ```
      PORT=5000
      MONGO_URI=your_mongodb_atlas_connection_string
      JWT_SECRET=a_very_strong_secret_key_for_jwt_signing
      ```
    - Replace placeholders with your actual values.

5. **Configure MongoDB Atlas Network Access:**
    - Log in to MongoDB Atlas.
    - Go to **Security > Network Access**.
    - Click **Add IP Address** and add your current IP (or `0.0.0.0/0` for development only).

---

## ▶️ Running the Application

Start the backend server in development mode:

```sh
npm run dev
# or
yarn dev
```

The server runs on [http://localhost:5000](http://localhost:5000) (or the port in your `.env`).

---

## 🌐 API Endpoints

### User Routes

- **POST `/api/users/signup`**  
  Registers a new user.  
  **Body:**  
  ```json
  { "fullName": "string", "username": "string", "email": "string", "password": "string" }
  ```
  **Response:**  
  ```json
  { "message": "User registered successfully", "user": {}, "token": "jwt_token" }
  ```

- **POST `/api/users/login`**  
  Authenticates a user.  
  **Body:**  
  ```json
  { "email": "string", "password": "string" }
  ```
  **Response:**  
  ```json
  { "message": "Logged in successfully", "user": {}, "token": "jwt_token" }
  ```

- **GET `/api/users/profile`** (Protected)  
  Retrieves authenticated user's profile.  
  **Headers:** `Authorization: Bearer <jwt_token>`  
  **Response:**  
  ```json
  { "user": {}, "message": "This is a protected profile." }
  ```

---

## 📂 Folder Structure

```
Backend/
├── src/
│   ├── config/           # Configurations (db, etc.)
│   ├── controllers/      # Request handlers
│   ├── middleware/       # Express middleware
│   ├── models/           # Mongoose schemas
│   └── routes/           # API routes
├── app.js                # Express app setup
├── server.js             # Server entry point
├── .env                  # Environment variables
├── package.json          # Dependencies & scripts
└── ...
```

---

## 🤝 Contributing

1. Fork the repository.
2. Create a new branch:  
    `git checkout -b feature/your-feature-name`
3. Make your changes and commit:  
    `git commit -m 'Add new feature'`
4. Push to your branch:  
    `git push origin feature/your-feature-name`
5. Create a Pull Request.

---

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for details.
