# User Management System

A RESTful User Management System built using Node.js, Express, and MongoDB.  
This project supports user registration, CRUD operations, authentication, and image upload.

---

## 🚀 Features
- User Registration
- CRUD Operations (Create, Read, Update, Delete)
- RESTful APIs
- Basic Authentication
- Image Upload using Multer
- MongoDB integration using Mongoose
- API testing using Postman

---

## 🛠 Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer
- bcrypt
- Postman

---

## 📂 Project Structure
controllers/
middleware/
models/
routes/
views/
server.js

---

## ⚙️ Setup Instructions

1️⃣ Clone Repository
git clone https://github.com/YOUR_USERNAME/user-management-system-nodejs.git
cd user-management-system-nodejs
2️⃣ Install Dependencies
npm install
3️⃣ Environment Variables

Create a .env file:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/userdb
ADMIN_USER=admin
ADMIN_PASS=12345
4️⃣ Run the Server
node server.js

##Frontend

Registration Form:

http://localhost:5000/register