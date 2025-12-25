# 📊 Admin Dashboard with Analytics & Reporting

A modern **Admin Dashboard** built using the **MEAN stack (MongoDB, Express.js, Angular, Node.js)**.

This project was developed as part of an assignment to demonstrate a **real-world admin panel architecture** commonly used in **CRM and analytics platforms**.

The system provides **secure authentication**, **real-time analytics visualization**, and **admin-level user management** in a **clean, responsive UI**.

---

## 🌟 Key Features

### 🔐 Authentication & Authorization
- User Login & Admin Login
- JWT-based authentication
- Role-based access control (Admin / User)
- Route protection using Angular Guards
- Secure logout functionality

---

### 📊 Analytics Dashboard
- Total Users count
- Active Users count
- Blocked Users (derived metric)
- Today’s Sign-ups
- Real-time analytics updates (auto-refresh)
- Bar chart visualization using **Chart.js**
- Downloadable analytics report (JSON)

---

### 👥 User Management (Admin Only)
- View all registered users
- Search users by name or email
- Filter users by status (Active / Blocked)
- Dynamically activate or block users

---

### 🎨 UI & Responsiveness
- Persistent sidebar layout (CRM-style)
- Collapsible sidebar for mobile & tablet views
- Fully responsive design (Desktop, Tablet, Mobile)
- Clean and modern admin interface

---

## 🚀 Tech Stack

### Frontend
- Angular (Standalone Components)
- Angular Router
- Chart.js
- HTML, CSS, TypeScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Tokens)

---

## 📁 Project Structure

```bash
admin-dashboard-assignment/
│
├── client/
│   ├── src/
│   │   ├── app/
│   │   │   ├── pages/
│   │   │   ├── services/
│   │   │   ├── guards/
│   │   │   └── app.routes.ts
│   │   └── environments/
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## ⚙️ Installation & Setup

### 📋 Prerequisites

Ensure the following are installed on your system:

- **Node.js** (v18+)
- **Angular CLI** (v16+)
- **MongoDB** (Local or Cloud)

---

### 🔹 Backend Setup

```bash
cd server
npm install
npm run dev
```

### Backend runs at:

```dts
http://localhost:5000
```

### 🔹 Frontend Setup

```bash
cd client
npm install
ng serve
```

### Frontend runs at:

```dts
http://localhost:4200
```

## 🌱 Environment Configuration
### 🔹 Server Environment Variables (.env)

Create the following file inside the server directory
(ignored in Git for security):

```bash
server/.env
```

Add the following content:

```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-name>.mongodb.net/admin_dashboard
JWT_SECRET=your_super_secret_jwt_key
```

### 🔹 Frontend Environment Configuration

Create the following file locally
(ignored in Git for security):

```
client/src/environments/environment.ts
```

Add the content:

```
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5000/api'
};
```

📌 A template file environment.example.ts is provided in the repository.

## 🔑 Default Admin Credentials (For Evaluation)

To access the **Admin Dashboard**, please use the following default admin credentials:

- **Email:** admin@example.com  
- **Password:** admin123

📌 These credentials are created using the `createAdmin.js` script during initial setup.  
📌 This is a **test admin account** provided only for evaluation purposes.


## 🔐 Authentication Flow

- User/Admin logs in using credentials

- Backend verifies credentials and issues a JWT

- JWT is stored on the client side

- Protected routes are guarded using AuthGuard & AdminGuard

- Admin-only routes are accessible only to admin users

## 🔐 Security Features

- JWT-based authentication

- Role-based route protection

- Secure logout implementation

- Environment variables secured using .env

- No sensitive configuration files committed to GitHub

## 📦 Versions Used

- Node.js: v18.x

- Angular: v16.x

- MongoDB: v6.x

- Chart.js: v4.x

## 👨‍💻 Author
```
Vivek Goud
Admin Dashboard Assignment Submission
```

## 🙏 Acknowledgments

- This project was developed as part of a technical assignment provided by **SmartWinnr**.
- The assignment helped in applying and demonstrating real-world full-stack development skills using the MEAN stack.
- Official documentation and community resources were referred to for implementation guidance.
