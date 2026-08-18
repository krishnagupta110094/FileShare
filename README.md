# 📦 FileShare

A modern full-stack **ZIP file sharing** web application. Upload a ZIP (up to 50MB), get a shareable link, and notify recipients via email — all in seconds.

![Tech Stack](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=flat&logo=mongodb&logoColor=white)
![Redux](https://img.shields.io/badge/Redux-593D88?style=flat&logo=redux&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=flat&logo=tailwind-css&logoColor=white)

---

## ✨ Features

- 📦 Drag & drop ZIP file upload
- ⚡ 50MB file size limit enforced on frontend & backend
- 🔗 Unique shareable download link per file
- 📧 Email notifications to sender and all recipients
- ⏳ Files auto-expire after 7 days (MongoDB TTL index)
- 📊 Download count tracking
- 🎨 Modern dark UI with Tailwind CSS + glassmorphism

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Backend | Node.js, Express.js, MongoDB (Mongoose) |
| Frontend | React.js, Redux Toolkit, Vite |
| File Storage | ImageKit CDN |
| Email | Nodemailer + Gmail SMTP |
| Styling | Tailwind CSS |

---

## 📁 Project Structure

```
FileShare/
├── backend/
│   ├── config/         # db.js, imagekit.js, mailer.js
│   ├── controllers/    # fileController.js
│   ├── middlewares/    # multer.js (ZIP-only, 50MB limit)
│   ├── models/         # File.js (Mongoose schema)
│   ├── routes/         # fileRoutes.js
│   ├── utils/          # emailTemplate.js, generateToken.js
│   ├── server.js
│   ├── .env.example    ← copy to .env and fill in values
│   └── package.json
└── frontend/
    ├── src/
    │   ├── app/        # Redux store
    │   ├── components/ # Navbar, DropZone, EmailInput, ProgressBar, ShareCard
    │   ├── features/   # fileSlice.js
    │   ├── pages/      # HomePage, DownloadPage, NotFoundPage
    │   └── services/   # fileService.js (Axios)
    ├── .env.example    ← copy to .env and fill in values
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js LTS](https://nodejs.org/) (v18+)
- MongoDB Atlas account
- [ImageKit](https://imagekit.io/) account
- Gmail account with [App Password](https://myaccount.google.com/apppasswords) enabled

### 1. Clone the repo

```bash
git clone https://github.com/krishnagupta110094/FileShare.git
cd FileShare
```

### 2. Backend setup

```bash
cd backend
cp .env.example .env       # then fill in your real values
npm install
npm run dev
```

Backend runs at → **http://localhost:5000**

### 3. Frontend setup

```bash
cd frontend
cp .env.example .env       # already configured for local dev
npm install
npm run dev
```

Frontend runs at → **http://localhost:5173**

---

## 🔐 Environment Variables

### Backend (`backend/.env`)

| Variable | Description |
|---|---|
| `MONGODB_URL` | MongoDB Atlas connection string |
| `IMAGEKIT_PUBLIC_KEY` | ImageKit public key |
| `IMAGEKIT_PRIVATE_KEY` | ImageKit private key |
| `IMAGEKIT_URL_ENDPOINT` | ImageKit URL endpoint |
| `MAIL_HOST` | SMTP host (`smtp.gmail.com`) |
| `MAIL_USER` | Gmail address |
| `MAIL_PASS` | Gmail App Password (16 chars) |
| `FRONTEND_URL` | Frontend URL for email share links |
| `JWT_SECRET` | Any random secret string |

### Frontend (`frontend/.env`)

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend API base URL |

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/files/upload` | Upload ZIP file + send emails |
| `GET` | `/api/files/:token` | Fetch file metadata by share token |
| `DELETE` | `/api/files/:token` | Delete file from ImageKit + DB |

---

## 📄 License

MIT © [Krishna Gupta](https://github.com/krishnagupta110094)
