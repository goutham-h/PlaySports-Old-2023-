# 🏟️ PlaySports — Sports Turf Booking Platform

<div align="center">

![Node.js](https://img.shields.io/badge/Node.js-LTS-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-4.18.2-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-7.3.0-880000?style=for-the-badge)
![License](https://img.shields.io/badge/License-ISC-blue?style=for-the-badge)

A full-stack **Node.js + Express + MongoDB Atlas** sports turf booking platform. Supports user & admin authentication, turf listing with image uploads, availability management, and booking scheduling.

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Database Collections](#database-collections)
- [API Endpoints](#api-endpoints)
- [Environment Variables](#environment-variables)
- [Installation & Setup](#installation--setup)
- [Running the Project](#running-the-project)
- [Frontend Views](#frontend-views)
- [Known Issues & Improvements](#known-issues--improvements)

---

## 🌐 Overview

**PlaySports** is a turf booking management system that allows:

- 👤 **Users** — Register, login, and browse available sports turfs
- 🛡️ **Admins** — Manage turf listings, pricing, and availability
- 🏟️ **Turf Owners** — Register their turfs with images and full details
- 📅 **Booking System** — Schedule turf sessions by selecting time, date, and price

The backend exposes a **REST API** consumed by a frontend built with **EJS templates** (HTML/CSS/JS), served as static files via Express.

---

## 🛠️ Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| **Runtime** | Node.js | LTS |
| **Framework** | Express.js | ^4.18.2 |
| **Database** | MongoDB Atlas | Cloud |
| **ODM** | Mongoose | ^7.3.0 |
| **MongoDB Driver** | mongodb | ^5.6.0 |
| **File Upload** | express-fileupload | ^1.4.0 |
| **Environment** | dotenv | ^17.4.2 |
| **Frontend** | EJS Templates (HTML/CSS/JS) | — |
| **Package Manager** | npm | — |
| **OS** | Windows | — |

---

## 📁 Project Structure

```
MAIN Project/
├── index.js                  # ★ Main server — Express app + all API routes
├── app.js                    # Sandbox / reference Express app
├── test.js                   # API connection test script
├── run.bat                   # Windows auto-restart startup script
├── package.json              # Project metadata and dependencies
├── .env                      # Environment variables (NOT committed to git)
├── Db.txt                    # MongoDB connection string reference
│
├── modals/                   # Mongoose schemas (data models)
│   ├── user.js               # User schema
│   ├── admin.js              # Admin schema
│   ├── turflist.js           # Turf listing schema
│   ├── turfmanage.js         # Turf availability & pricing schema
│   └── turfbooking.js        # Booking records schema
│
├── DbModel/                  # Legacy model reference
│   └── user.js
│
├── image/                    # Uploaded turf images (served as static)
│
├── public/                   # Static frontend assets (CSS, JS, images)
│
└── views/                    # EJS template pages
    ├── main/
    │   ├── home.ejs          # Home / landing page with turf listings
    │   ├── login.ejs         # Login & signup page
    │   ├── about.ejs         # About PlaySports page
    │   ├── contact.ejs       # Contact information page
    │   └── components/       # Reusable EJS components (navbar, footer, etc.)
    └── backup/               # Backup view files
```

---

## 🗄️ Database Collections

**Database Name:** `Turf` (MongoDB Atlas)

| # | Collection | Fields | Description |
|---|-----------|--------|-------------|
| 1 | `User` | `id`, `username`, `email`, `phone`, `password`, `timestamps` | Registered app users |
| 2 | `admin` | `username`, `email`, `phone`, `password`, `timestamps` | Admin accounts |
| 3 | `Turflist` | `id`, `name`, `location`, `image`, `description`, `timestamps` | Turf listings catalogue |
| 4 | `Turfmanage` | `tname`, `time`, `image`, `price`, `turfstatus`, `timestamps` | Turf availability & pricing |
| 5 | `Turfbooking` | `tname`, `time`, `price`, `date`, `timestamps` | Booking records |

> All collections include `createdAt` and `updatedAt` timestamps automatically via Mongoose.

---

## 🔌 API Endpoints

### Base URL
```
http://localhost:4000
```

---

### 🔐 Authentication

| Method | Endpoint | Description | Body |
|--------|---------|-------------|------|
| `POST` | `/signup` | Register a new user | `{ id, username, email, phone, password }` |
| `POST` | `/login` | User login | `{ email, password }` |
| `POST` | `/signupadmin` | Register a new admin | `{ username, email, phone, password }` |
| `POST` | `/loginadmin` | Admin login | `{ username, password }` |

**Response Format:**
```json
// Success
{ "status": 200, "data": "valid user", "user": { ...userObject } }

// Failure
{ "status": 404, "data": "invalid user" }
```

---

### 🏟️ Turf Management

| Method | Endpoint | Description | Body / Params |
|--------|---------|-------------|--------------|
| `POST` | `/turfregister` | Register a new turf with image | `multipart/form-data` — `{ id, name, location, description, pic (file) }` |
| `POST` | `/turfmanage` | Add turf availability / pricing | `{ tname, time, image, price, turfstatus }` |
| `GET` | `/turflistview` | Get all turf listings | — |
| `GET` | `/turfmanageview` | Get all turf management records | — |
| `DELETE` | `/deleteturflist` | Delete a turf listing | `{ name }` in body |
| `DELETE` | `/deleteturf` | Delete a turf management entry | `?tname=<name>` or `{ tname }` in body |

> **Image Upload Notes:**
> - Image must be sent as the `pic` field in `multipart/form-data`
> - Saved to `./image/` directory
> - Accessible publicly at `/cdn/image/<filename>`

---

### 📅 Turf Booking

| Method | Endpoint | Description | Body |
|--------|---------|-------------|------|
| `POST` | `/turfbooking` | Create a new booking | `{ tname, time, price, date }` |
| `GET` | `/turfbookingview` | Get all bookings | — |
| `POST` | `/loginturfbooking` | Look up a specific booking | `{ tname, ... }` |

---

### 👤 User & Admin Data

| Method | Endpoint | Description |
|--------|---------|-------------|
| `GET` | `/view` | Fetch all users |
| `GET` | `/viewadmin` | Fetch all admins |
| `PUT` | `/` | Update user by `id` (query param) |
| `DELETE` | `/` | Delete user by `id` (query param) |

---

### 🔎 Turf Lookup

| Method | Endpoint | Description |
|--------|---------|-------------|
| `POST` | `/loginturflist` | Find a specific turf in listings |
| `POST` | `/loginturfmanage` | Find specific turf management record |

---

### 🩺 Health Check

| Method | Endpoint | Response |
|--------|---------|---------|
| `GET` | `/` | `"ok"` |

---

## ⚙️ Environment Variables

Create a `.env` file in the project root:

```env
# Server Port
PORT=4000

# MongoDB Atlas Connection String (database name is appended in code)
MONGO=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/
```

> ⚠️ **Never commit `.env` to version control.** It is listed in `.gitignore`.

The database name `Turf` is automatically appended in `index.js`:
```js
const MONGO_URI = (process.env.MONGO || '<fallback-uri>') + 'Turf';
```

---

## 🚀 Installation & Setup

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- [npm](https://www.npmjs.com/) (bundled with Node.js)
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account with a cluster created

### Steps

```powershell
# 1. Clone the repository
git clone https://github.com/<your-username>/playsports.git
cd playsports

# 2. Install dependencies
npm install

# 3. Create the environment file
copy NUL .env
# Open .env and add your PORT and MONGO values

# 4. Start the server
npm start
```

---

## ▶️ Running the Project

### Option 1 — npm (standard)
```powershell
npm start
```

### Option 2 — Windows Batch Script (auto-restart on crash)
```powershell
.\run.bat
```

The `run.bat` script restarts the server automatically if it crashes:
```bat
@echo off
title PlaySports Server
echo Starting the project....
:Reconnected
npm start
goto Reconnected
```

### Option 3 — Direct Node
```powershell
node index.js
```

### Expected Output
```
Starting the server...
App listening on http://localhost:4000/
✅ MongoDB connected successfully
```

---

## 🖥️ Frontend Views

EJS templates are located in `views/main/` and rendered as HTML pages.

| Page | File | Description |
|------|------|-------------|
| Home | `home.ejs` | Landing page with turf listings |
| Login | `login.ejs` | User login & registration forms |
| About | `about.ejs` | About PlaySports |
| Contact | `contact.ejs` | Contact information |

Static assets are served from:
- `public/` — CSS, JS, and frontend images
- `image/` — Uploaded turf images (accessible at `/cdn/image/<filename>`)

---

## 🌍 CORS Configuration

The server is configured to allow cross-origin requests (suitable for development):

```js
res.setHeader('Access-Control-Allow-Origin', '*');
res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
```

> ⚠️ Restrict `Access-Control-Allow-Origin` to your actual domain before deploying to production.

---

## 📦 Dependencies

```json
{
  "dotenv": "^17.4.2",
  "express": "^4.18.2",
  "express-fileupload": "^1.4.0",
  "mongodb": "^5.6.0",
  "mongoose": "^7.3.0"
}
```

Install all dependencies with:
```powershell
npm install
```

---

## ⚠️ Known Issues & Improvements

| # | Issue | Recommendation |
|---|-------|---------------|
| 1 | **Duplicate function names** — `dataupdate` and `datadelete` are defined twice | Refactor into uniquely named functions |
| 2 | **Plain-text passwords** — No password hashing implemented | Use `bcrypt` for password hashing |
| 3 | **No auth middleware** — No JWT or session tokens | Implement JWT-based authentication |
| 4 | **Local image storage** — Images saved to `./image/` directory | Use cloud storage (AWS S3 / Cloudinary) for production |
| 5 | **No input validation** — No request body validation | Add `express-validator` or `joi` |
| 6 | **Open CORS** — `Access-Control-Allow-Origin: *` | Restrict to specific domains in production |

---

## 📄 License

**ISC** — Free to use and modify.

---

<div align="center">

*🏟️ PlaySports — Connecting players to the best turfs near them.*

</div>
