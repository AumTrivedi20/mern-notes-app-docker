# 📝 Cloud-Based Notes Web Application (MERN + Docker)

A full-stack **Notes Web Application** built using the **MERN stack** (MongoDB, Express.js, React.js, Node.js) and **Docker**. This project demonstrates how to build, containerize, and run a modern web application using industry-standard practices.

> ⚠️ **Note:** This project is currently configured for **local development using Docker**. It has **not been deployed to Microsoft Azure yet**.

---

## 🚀 Features

* User authentication (Login & Register)
* Create, Read, Update, and Delete (CRUD) notes
* RESTful API architecture
* Dockerized frontend and backend services
* Environment-based configuration using `.env` files

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Axios
* HTML, CSS, JavaScript

### Backend

* Node.js
* Express.js
* MongoDB (Mongoose)
* JSON Web Tokens (JWT)

### DevOps / Tools

* Docker
* Docker Compose
* Git & GitHub

---

## 📁 Project Structure

```
notes-app/
│
├── backend/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── package.json
│   └── src/
│
├── .gitignore
├── docker-compose.yml
└── README.md
```

---

## 🐳 Docker Setup (Local Development)

### 🔹 Prerequisites

Make sure you have the following installed:

* Docker
* Docker Compose
* Git

---

### 🔹 Steps to Run the Project

1. **Clone the repository**

```bash
git clone <your-github-repo-url>
cd notes-app
```

2. **Create environment files**

Create `.env` files inside `backend` and `frontend` folders as required.

Example (`backend/.env`):

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

3. **Build and start containers**

```bash
docker-compose up --build
```

4. **Access the application**

* Frontend: [http://localhost:3000](http://localhost:3000)
* Backend API: [http://localhost:5000](http://localhost:5000)

---

## 🔗 API Overview (Sample)

| Method | Endpoint             | Description   |
| ------ | -------------------- | ------------- |
| POST   | `/api/auth/register` | Register user |
| POST   | `/api/auth/login`    | Login user    |
| GET    | `/api/notes`         | Get all notes |
| POST   | `/api/notes`         | Create note   |
| PUT    | `/api/notes/:id`     | Update note   |
| DELETE | `/api/notes/:id`     | Delete note   |

---

## 🧪 Testing

* API tested using Postman
* Frontend tested locally via browser

---

## 📌 Current Status

* ✅ Local development with Docker completed
* ❌ Not deployed to Microsoft Azure yet
* 🔄 Azure deployment planned for future

---

## 📚 Learning Outcomes

* Hands-on experience with MERN stack
* Understanding RESTful APIs and CRUD operations
* Practical Docker and Docker Compose usage
* Git and GitHub workflow

---

## 👤 Author

**Aum Trivedi**
BE Computer Scinces & Engineering (GTU)
Aspiring Cloud / DevOps Engineer

---

## 📜 License

This project is for **learning and educational purposes**.
