# 🌐 TalentPool Community Engagement Platform

The scope of TalentPool is to provide a platform where individuals can showcase their skills, join or create projects, and collaborate in real time. It’s not just a project management tool, but also a networking platform for job opportunities, volunteering, and collaborations. I chose this because many talented people struggle to find meaningful collaborations, and organizations find it hard to discover skilled contributors. This project bridges that gap.


---

## 🚀 Features

### 🔐 Authentication & User Management
- Secure user authentication using **JWT**.
- Role-based access (Student, Admin).
- Profile management with basic details and project participation.

### 📊 Dashboard
- Interactive dashboard showing:
  - **Active projects**  
  - **Project details**  
  - **Team members **  
  - **Assigned tasks**
  - **Create Project**
  <img width="1920" height="1080" alt="Image" src="https://github.com/user-attachments/assets/58bf587d-b3db-42d3-aef7-08fa71fcc068" />
  <img width="1920" height="1080" alt="Image" src="https://github.com/user-attachments/assets/a76dcd9a-4ecd-4cfb-ba60-b176a0bf57f2" />
  <img width="1920" height="1080" alt="Image" src="https://github.com/user-attachments/assets/d5284c45-792c-40d0-bd06-c52895665ab9" />

### 💬 Real-Time Communication
- **Project-based chat** with **Socket.io**.
- Support for:
  - Real-time messaging
  - Notifications

### 📁 Project Management
- Create and manage projects.
- Add team members, assign roles.
- Share resources: links, files, notes.
- Task progress monitoring.

### 🎨 User Interface
- Built with **React + Tailwind CSS**.
- Responsive, clean, and easy-to-use design.
- Dashboard cards & detail views for better project visualization.

---

## 🛠️ Tech Stack

**Frontend**
- React (Vite)  
- Tailwind CSS  

**Backend**
- Node.js  
- Express.js  
- Socket.io  

**Database**
- MongoDB (Mongoose ODM)  

**Authentication**
- JWT (JSON Web Token)  

**Deployment**
- Frontend: Vercel  
- Backend: Render 

---

## 📂 Project Structure
```
TalentPool_CommunityEngagement/
│
├── backend/ # Express.js backend
│ ├── models/ # MongoDB models (User, Project, Message)
│ ├── routes/ # API routes (auth, projects, chat)
│ ├── controllers/ # Controllers for business logic
│ └── server.js # Entry point
│
├── frontend/ # React frontend
│ ├── src/
│ │ ├── components/ # Reusable UI components
│ │ ├── pages/ # Dashboard, Login, Signup, Home
│ │ ├── context/ # Auth context
│ │ ├── hooks/ # Custom hooks (useAxios, etc.)
│ │ └── App.jsx
│ └── vite.config.js
│
└── README.md # Documentation
```
## Backend Setup
- cd backend
- npm install
- npm run dev
------------------
## Create a .env file with:
- PORT=5000
- MONGO_URI=your_mongodb_connection
- JWT_SECRET=your_secret_key
  ----------------
## Frontend Setup
- cd frontend
- npm install
- npm run dev
## 🤝 Contributing

- Fork the repository

- Create a feature branch (git checkout -b feature-name)

- Commit changes (git commit -m "Add new feature")

- Push to branch (git push origin feature-name)

- Open a Pull Request
