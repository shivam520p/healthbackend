# Backend API – Setup & Configuration
This repository contains the backend service for the application. Follow the steps below to configure and run the project locally or in production.
---
## 🚀 Tech Stack
* **Node.js**
* **Express.js**
* **MongoDB** (or any supported database)
* **JWT** for Authentication
* **Cloudinary** for Media Storage
---
## 📁 Environment Variables
Create a `.env` file in the root of the project and add the following variables:
```env
# Server Configuration
PORT=8000
# Database Configuration
DB_URL=mongodb+srv://<username>:<password>@cluster0.mongodb.net/<database_name>
# Authentication
JWT_SECRET_KEY=your_super_secure_jwt_secret_key
# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```
⚠️ **Important:** Never commit your `.env` file to version control.
---
## 🛠 Installation
```bash
# Install dependencies
npm install
```
or
```bash
yarn install
```
---
## ▶️ Run the Server
### Development Mode
```bash
npm run dev
```
### Production Mode
```bash
npm start
```

The server will start at:

```
http://localhost:8000
```
---

## 🔐 Authentication

* Uses **JWT (JSON Web Token)** for secure authentication
* Token should be sent in the request header:

```http
Authorization: Bearer <your_token>
```
---

## ☁️ Cloudinary Usage
Cloudinary is used for uploading and managing images/videos.
Ensure your Cloudinary credentials are correctly set in the `.env` file.
---

## 📂 Project Structure

```
backend/
├── src/
│   ├── controllers/
|   ├── database/
│   ├── routes/
│   ├── models/
│   ├── middlewares/
|   ├── utils/
│   └── app.js
├── .env
├── package.json
└── README.md
```
---
## 🧪 API Testing
You can test APIs using:
* Postman
* Thunder Client (VS Code)
Make sure the backend server is running before testing endpoints.
---
## 🧾 Common Scripts

```json
"scripts": {
  "dev": "nodemon src/index.js",
  "start": "node src/index.js"
}
```
---
## 🛡 Security Best Practices
* Keep your `JWT_SECRET_KEY` strong and private
* Do not expose database credentials
* Use HTTPS in production

---

## 📄 License

This project is licensed under the MIT License.

---

## 🤝 Support

If you face any issues or have questions, feel free to raise an issue
