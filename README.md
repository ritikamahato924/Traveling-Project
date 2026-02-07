# Traveling Project

## Overview
A full-stack travel listings web application built with Node.js, Express.js, MongoDB, and EJS. This project includes authentication, session management, CRUD operations, and server-side rendering.

**Live URL (Render):**  
https://traveling-project-1.onrender.com/listings

---

## 🧠 Why this README exists

This file is your future-proof deployment + setup guide so you don’t forget:

- how the project is structured
- how to run it locally
- how to deploy it on Render
- common mistakes and fixes

---

## 🛠 Tech Stack

- Backend: Node.js, Express.js
- Database: MongoDB Atlas
- Authentication: Passport.js (Local Strategy)
- Sessions: express-session + connect-mongo
- Views: EJS + ejs-mate
- Styling & Assets: Public folder
- Deployment: Render (Free Tier)

## ▶️ Run Locally

### 1️⃣ Install dependencies
npm install

### 2️⃣ Start the server
node app.js

### 3️⃣ Open in browser

http://localhost:8080

## 🔌 Port Configuration

const port = process.env.PORT || 8080;


## 🚀 How to Deploy (Render)

### 1️⃣ Create Web Service
- Go to **Render Dashboard**
- Click **New → Web Service**
- Connect your **GitHub repository**
- Select branch: `main`
- Runtime: **Node**

---

### 2️⃣ Build & Start Commands
Set the following in Render:


- Build Command: npm install
- Start Command: node app.js
- Root Directory Optional: Leave it empty

- Environment Variables --> copy all .env (vs code) to render environmental variables
- You see in right side in render --> connect --> copy all ip address individually and add to your atlas(mongodB) remember you are open correct email and organization.

- Deploy
Click Manual Deploy --> Clear cache and deploy
Watch logs for:

connected to DB
app is listening on 10000
==> Your service is live 🎉



## Free Tier Note

Render free services sleep after inactivity

First request may take 20–50 seconds

This is normal behavior


That’s it.  
This section alone will save you **hours next time** 🚀

