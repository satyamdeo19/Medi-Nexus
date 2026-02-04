# Medi-Nexus - Production-Ready eHealth Platform

Medi-Nexus is a full-stack MERN application connecting patients, doctors, and pharmacies. It features appointment booking, medicine ordering, and emergency blood request services, built with a focus on scalability, security, and modern UI/UX.

## 🚀 Features

### 👤 User (Patient)
- **Authentication**: JWT-based Login/Register + Google OAuth 2.0.
- **Find Doctors**: Search by name or specialization using advanced filters.
- **Book Appointments**: Real-time slot booking with doctors.
- **Order Medicines**: Browse catalog, add to cart, and checkout (Cash on Delivery).
- **Blood Requests**: Create emergency blood requests and view nearby needs.
- **Dashboard**: Track orders and appointments.

### 👨‍⚕️ Doctor
- **Profile Management**: Manage specialization, fees, and bio.
- **Dashboard**: View upcoming appointments and manage schedule.

### 🛡️ Admin
- **User Management**: View and manage users/doctors.
- **Analytics**: Overview of platform activity (users, orders, revenue).

## 🛠 Tech Stack

- **Frontend**: React 18, Vite, Redux Toolkit, Tailwind CSS, Ant Design.
- **Backend**: Node.js, Express.js (Serverless-ready).
- **Database**: MongoDB Atlas (Mongoose ODM).
- **Authentication**: JWT (Access/Refresh Tokens), Google OAuth (via Google APIs).
- **Deployment**: Configured for Vercel (Client & Server).

## 📂 Project Structure

```bash
Medi-Nexus/
├── client/           # React Frontend
│   ├── src/
│   │   ├── features/ # Redux Slices (Auth, Doctors, Cart, etc.)
│   │   ├── pages/    # Route Components
│   │   └── ...
├── server/           # Express Backend
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   └── routes/
│   └── index.js      # Entry point
```

## 🔧 Setup & Installation

### Prerequisites
- Node.js (v16+)
- MongoDB URI
- Google OAuth Client ID/Secret

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/Medi-Nexus.git
cd Medi-Nexus
```

### 2. Setup Server
```bash
cd server
npm install
```
Create `server/.env`:
```env
PORT=5000
MONGO_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
NODE_ENV=development
GOOGLE_CLIENT_ID=your_google_id
GOOGLE_CLIENT_SECRET=your_google_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback
```
Run Server:
```bash
npm run dev
```

### 3. Setup Client
```bash
cd client
npm install
```
Create `client/.env` (optional if defaults work):
```env
VITE_API_URL=http://localhost:5000
```
Run Client:
```bash
npm run dev
```

## 📡 API Endpoints

### Auth
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/google` - Google Login

### Doctors
- `GET /api/doctors` - content
- `POST /api/appointments` - Book appointment

### Medicines
- `GET /api/medicines` - content
- `POST /api/orders` - Place order

### Blood Requests
- `GET /api/blood-requests` - View requests
- `POST /api/blood-requests` - Create request

## 🛡️ Security Features
- **Helmet**: Secure HTTP headers.
- **CORS**: Restricted origin access.
- **Input Validation**: Zod schemas for auth.
- **Password Hashing**: Bcryptjs.
- **Protected Routes**: Middleware for Role-Based Access Control.

## 📄 License
MIT
