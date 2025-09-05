 Ratings App

A fullstack project built using **React (Vite)**, **Express.js**, **Prisma**, and **SQLite**.  
Implements role-based authentication (Admin, Owner, User), store management, and rating system.

---

 🚀 Features
- **User Roles:** Admin, Store Owner, User
- **Authentication:** Signup, Login with JWT
- **Store Management:** Add stores (Admin), view all stores
- **Rating System:** Users can rate stores and update their ratings
- **Dashboards:**
  - Admin can view all users & stores
  - Owner can view ratings for their stores
- **Database:** Prisma ORM + SQLite (easy local setup)

---
🛠️ Tech Stack
- **Frontend:** React + Vite + Axios + React Router
- **Backend:** Node.js + Express.js + Prisma ORM
- **Database:** SQLite (dev) — easily swappable for PostgreSQL/MySQL
- **Auth:** JWT-based authentication
- **Styling:** Plain CSS (can be upgraded to Tailwind)

---

🧑‍💻 Getting Started (Local Setup)

 1️⃣ Clone the repository
```bash
git clone https://github.com/Trupti1609/JavaScript_project.git
cd JavaScript_project


---
*BACKEND *
cd server
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run seed
npm run dev
-----


*FRONTEND*
cd client
npm install
npm run dev
