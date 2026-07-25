# 🚀 DevSphere - AI Powered Developer Knowledge Sharing Platform

## 📌 Overview

**DevSphere** is a full-stack developer community platform designed for programmers to share knowledge, improve skills, and collaborate with other developers.

The platform combines the best concepts of **Medium, Stack Overflow, and GitHub Discussions** into one ecosystem where developers can:

- Write and publish technical articles
- Share programming code snippets
- Ask and answer technical questions
- Build developer profiles
- Follow other developers
- Receive real-time notifications
- Get AI-powered writing and coding assistance

The main goal of DevSphere is to create a centralized learning and collaboration environment for software developers.

---

# 🎯 Problem Statement

Developers usually learn from multiple disconnected platforms:

- Technical blogs
- YouTube tutorials
- Stack Overflow
- GitHub repositories
- Social media communities

This creates several challenges:

- Difficult to discover high-quality technical content
- Beginners struggle to find structured learning resources
- Developers cannot easily build their technical reputation
- Knowledge sharing is fragmented across different platforms

DevSphere solves this problem by providing a dedicated developer-focused knowledge-sharing platform.

---

# ✨ Key Features

## 🔐 Authentication & Authorization

Secure user authentication system using JWT.

Features:

- User registration
- Login/logout
- Password encryption
- Protected routes
- Role-based authorization
- Admin access control

Authentication technologies:

- JWT
- bcrypt
- HTTP-only cookies

---

# 👨‍💻 Developer Profiles

Every developer gets a personalized profile page.

Users can showcase:

- Profile image
- Bio
- Technical skills
- Social links
- Published articles
- Code snippets
- Questions
- Followers and following

Example:

```

Developer Profile

Name:
Sandun Theekshana

Role:
Full Stack Developer

Skills:
React
Node.js
MongoDB
Flutter

Articles:
25

Followers:
500

```

---

# 📝 Technical Article Publishing System

The core feature of DevSphere.

Developers can create and share technical content.

Supported features:

- Create articles
- Edit articles
- Delete articles
- Draft system
- Publish articles
- Markdown editor
- Cover image upload
- Tags and categories
- Reading time calculation
- Views tracking

Example articles:

```

How JWT Authentication Works

Building REST APIs with Node.js

Flutter State Management Guide

MongoDB Optimization Techniques

````

---

# 💻 Code Snippet Sharing

Developers can share useful code examples.

Features:

- Syntax highlighting
- Multiple programming language support
- Code copying
- Tags
- Likes


Supported languages:

- JavaScript
- TypeScript
- Python
- Java
- Dart
- C++
- C#

Example:

```javascript
const fetchUsers = async()=>{

 const response =
 await axios.get("/users");

 return response.data;

}
````

---

# ❓ Developer Question & Answer System

A Stack Overflow inspired discussion system.

Users can:

* Ask technical questions
* Provide answers
* Vote answers
* Accept the best answer
* Search questions

Example:

Question:

```
Why does React re-render components?
```

Answer:

```
React re-renders when state or props change.
Use memoization techniques to optimize performance.
```

---

# 🤝 Follow & Community System

Developers can follow other developers.

Features:

* Follow/unfollow users
* Personalized content feed
* Discover experts
* Developer networking

Users can see:

* Latest articles from followed developers
* Community activities

---

# 🔔 Real-Time Notification System

Implemented using Socket.io.

Users receive instant notifications for:

* New followers
* Article likes
* Comments
* New answers
* Mentions

Example:

```
🔔 John started following you

🔔 Sarah commented on your article

🔔 Your question received an answer
```

---

# 🤖 AI Powered Features

DevSphere integrates Google Gemini AI to improve developer productivity.

## AI Article Assistant

Helps developers create better technical content.

Capabilities:

* Generate article outlines
* Suggest titles
* Generate tags
* Improve writing quality

Example:

Input:

```
React Hooks Tutorial
```

AI generates:

```
Introduction

What are React Hooks?

useState explanation

useEffect examples

Best practices
```

---

## AI Code Explanation

Developers can paste code and get:

* Code explanation
* Improvement suggestions
* Best practices
* Optimization recommendations

Example:

Input:

```javascript
array.map(item=>item.name)
```

AI explains:

```
This code uses JavaScript map()
to transform array elements.
```

---

# 🔎 Advanced Search System

Global search across the platform.

Users can search:

* Developers
* Articles
* Questions
* Code snippets

Filters:

* Technology
* Category
* Date
* Tags

---

# 🛠️ Technology Stack

## Frontend

| Technology      | Purpose                 |
| --------------- | ----------------------- |
| React.js        | UI development          |
| Vite            | Build tool              |
| Tailwind CSS    | Styling                 |
| React Router    | Navigation              |
| Redux Toolkit   | Global state management |
| TanStack Query  | Server state management |
| Axios           | API communication       |
| React Hook Form | Form handling           |
| Zod             | Validation              |
| Lucide React    | Icons                   |

---

## Backend

| Technology | Purpose                 |
| ---------- | ----------------------- |
| Node.js    | Runtime environment     |
| Express.js | Backend framework       |
| MongoDB    | Database                |
| Mongoose   | Database modeling       |
| JWT        | Authentication          |
| bcrypt     | Password hashing        |
| Socket.io  | Real-time communication |
| Cloudinary | Image storage           |
| Multer     | File uploading          |

---

## AI Integration

| Technology        | Purpose               |
| ----------------- | --------------------- |
| Google Gemini API | AI assistant features |

---

# 🏗️ System Architecture

```
                 React Client
                     |
                     |
                  Axios API
                     |
                     |
              Express Server
                     |
        -------------------------
        |                       |
     MongoDB                Cloudinary
        |
        |
     Socket.io
        |
        |
    Gemini AI API
```

---

# 📂 Project Structure

```
DevSphere

│
├── client
│
│   ├── src
│   │
│   ├── components
│   ├── pages
│   ├── hooks
│   ├── store
│   └── api
│
│
├── server
│
│   ├── src
│   │
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middleware
│   ├── services
│   └── config
│
└── README.md
```

---

# 🗄️ Database Design

## Users Collection

Stores developer information.

```
User

_id
name
email
password
avatar
bio
skills[]
followers[]
following[]
role
createdAt
```

---

## Articles Collection

```
Article

_id
title
content
author
tags[]
likes[]
comments[]
views
createdAt
```

---

## Questions Collection

```
Question

_id
title
description
author
answers[]
votes[]
createdAt
```

---

## Notifications Collection

```
Notification

_id
receiver
sender
type
message
read
createdAt
```

---

# 🔒 Security Features

Implemented security practices:

* JWT authentication
* Password encryption
* Input validation
* CORS configuration
* Helmet security headers
* API rate limiting
* Protected API routes
* Role-based permissions

---

# 🚀 Installation Guide

## Clone Repository

```bash
git clone https://github.com/yourusername/devsphere.git
```

---

# Backend Setup

Navigate:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create `.env`

```
PORT=5000

MONGO_URI=your_mongodb_url

JWT_SECRET=your_secret

CLOUDINARY_NAME=

CLOUDINARY_KEY=

CLOUDINARY_SECRET=

GEMINI_API_KEY=
```

Run server:

```bash
npm run dev
```

---

# Frontend Setup

Navigate:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Run application:

```bash
npm run dev
```

---

# 🌍 Deployment

Recommended deployment:

Frontend:

* Vercel

Backend:

* Railway / Render

Database:

* MongoDB Atlas

Storage:

* Cloudinary

---

# 🔮 Future Improvements

Planned features:

* GitHub profile integration
* Online coding playground
* AI-powered personalized learning paths
* Developer reputation system
* Team collaboration spaces
* Mobile application using Flutter
* Advanced recommendation engine

---

# 👨‍💻 Author

**Sandun Theekshana**

Full Stack Developer | MERN Stack | Flutter Developer
