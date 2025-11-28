# React + Vite

This repository contains the frontend application for the **Mission Control Dashboard**, built with React, Vite, and styled using Tailwind CSS. It provides an intuitive user interface for interacting with backend services, allowing users to register, log in, manage missions, and view their profiles.

## 🚀 Features

- **User Authentication Flow:** Animated login and signup pages.
- **Simulated Authentication:** Frontend simulates login and signup success for UI testing without a live backend.
- **Responsive Design:** Optimized for mobile, tablet, and desktop using Tailwind CSS.
- **Dashboard:** Personalized dashboard with quick links and feature highlights.
- **Missions Page:** Two-column layout for viewing and creating missions.
- **Profile Page:** Displays user profile details with placeholders for future features.
- **Interactive UI:** Modern elements with subtle animations and transitions.

## 🛠️ Technologies Used

- **React:** JavaScript library for building user interfaces.
- **React Router DOM:** Declarative routing.
- **Tailwind CSS:** Utility-first CSS framework.
- **Vite:** Fast frontend build tool.
- **JavaScript (ES6+):** Core language.

## 📋 Prerequisites

- **Node.js:** Version 14 or higher (v20.x recommended). [Download Node.js](https://nodejs.org/)
- **npm** or **Yarn:** Comes with Node.js.

## ⚙️ Installation

1. **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/mission-control-dashboard.git
    ```
    Replace with your actual repository URL.

2. **Navigate to the frontend directory:**
    ```bash
    cd mission-control-dashboard/Frontend
    ```

3. **Install dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

4. **Set up environment variables (optional, for real API connection):**
    Create a `.env` file in the `Frontend` directory:
    ```
    VITE_BACKEND_URL=http://localhost:5000/api
    ```
    For simulated authentication, this is not strictly necessary.

## ▶️ Running the Application

Start the development server:
```bash
npm run dev
# or
yarn dev
```
The app will open at [http://localhost:5173](http://localhost:5173) (or another port).

## 📂 Folder Structure

```
Frontend/
├── public/                 # Public assets (e.g., index.html)
├── src/
│   ├── assets/             # Static assets (optional)
│   ├── components/         # Reusable UI components
│   ├── context/            # React Context for global state
│   ├── pages/              # Application pages
│   ├── utils/              # Utility functions
│   ├── App.jsx             # Main app component
│   ├── index.css           # Global CSS (Tailwind, custom)
│   ├── main.jsx            # Entry point
│   └── ...
├── .env                    # Environment variables (optional)
├── .eslintrc.js            # ESLint config
├── package.json            # Dependencies and scripts
├── tailwind.config.js      # Tailwind config
├── vite.config.js          # Vite config
└── ...
```

## 📜 Available Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run preview` — Preview production build
- `npm run lint` — Lint codebase with ESLint
- `npm run format` — Format code with Prettier (if configured)
- `npm run test` — Run tests (if set up)

## 🌐 Learn More

- [Vite Documentation](https://vitejs.dev/guide/)
- [React Documentation](https://react.dev/)
- [ESLint Documentation](https://eslint.org/)
- [Prettier Documentation](https://prettier.io/)

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository.
2. Create a new branch: `git checkout -b feature/your-feature-name`
3. Make your changes and commit: `git commit -m 'Add new feature'`
4. Push to your branch: `git push origin feature/your-feature-name`
5. Create a Pull Request.

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for details.
