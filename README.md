

📄 README.md

# 🌙 Next.js Authentication System (Assignment)

This project is a **full-stack authentication system** built using **Next.js (App Router)**, **MongoDB**, and **JWT-based authentication**.  
It includes secure login, signup, and logout functionality with protected routes and a dark-themed responsive UI.  
It also demonstrates **optional n8n workflow integration** for automation tasks like sending emails or logging new signups.

---

## 🚀 Features

### 🧩 Backend
- **Next.js App Router APIs** for full serverless backend.
- **MongoDB (Mongoose)** for user data storage.
- **Secure password hashing** using `bcryptjs`.
- **JWT-based authentication** stored in httpOnly cookies.
- **Logout** endpoint clears cookie securely.
- **Token verification** endpoint for protected dashboard.

### 🎨 Frontend
- Built with **Next.js + Tailwind CSS (Dark Theme)**.
- Responsive UI for mobile and desktop.
- **Toast notifications** for feedback (login/signup/logout).
- **Protected Dashboard** verifying token before showing content.
- Modern teal-accented dark UI for professional look.

---

## 📂 Folder Structure



src/
├── app/
│ ├── api/
│ │ ├── signup/route.js
│ │ ├── login/route.js
│ │ ├── logout/route.js
│ │ └── verify-token/route.js
│ ├── signup/page.jsx
│ ├── login/page.jsx
│ ├── dashboard/page.jsx
│ ├── layout.js
│ └── page.js
│
├── lib/db.js
├── models/User.js
└── public/
└── (screenshots)


---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository
```bash
git clone <your-repo-url>
cd auth-app

2️⃣ Install Dependencies
npm install

3️⃣ Create .env.local
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_random_secret
N8N_WEBHOOK_URL=   # (optional, leave blank if not using n8n)

4️⃣ Run the Development Server
npm run dev


Visit http://localhost:3000

🧠 Authentication Flow

Signup:

Validates input and checks for existing email.

Hashes password with bcrypt.

Creates user, generates JWT token, and sets it in httpOnly cookie.

Optionally triggers an n8n webhook if configured.

Login:

Compares password and generates a new JWT token if valid.

Sets cookie and redirects to dashboard.

Dashboard:

Protected route that verifies token via /api/verify-token.

Displays user's name and email.

Logout:

Clears cookie and redirects to login page.

💻 API Endpoints
Method	Endpoint	Description
POST	/api/signup	Register new user & set JWT cookie
POST	/api/login	Login user & set JWT cookie
POST	/api/logout	Clear auth cookie
GET	/api/verify-token	Verify JWT token and return user data
🔔 Toast Notifications

Handled via react-hot-toast:

✅ Login Successful

✅ Signup Successful

✅ Logout Successful

⚠️ Invalid credentials / network errors

Position configured as top-center in layout.js.

⚡ Optional: n8n Integration (Bonus)

Even if your n8n free trial has expired, you can still include this feature at the code level to show understanding.

🧩 Code Snippet inside /api/signup/route.js
// Optional n8n Webhook Trigger (after user creation)
if (process.env.N8N_WEBHOOK_URL) {
  try {
    await fetch(process.env.N8N_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: user.name,
        email: user.email,
        signedUpAt: new Date().toISOString(),
      }),
    });
  } catch (err) {
    console.error("n8n webhook failed:", err.message);
    // Signup continues even if webhook fails
  }
}


💡 This ensures your system is ready for automation workflows
(e.g., sending emails or Slack notifications after signup).

You can later connect this webhook to any n8n workflow to send notifications, log to Google Sheets, etc.

🧾 Tech Stack
Category	Tools
Frontend	Next.js 14+, Tailwind CSS
Backend	Next.js App Router APIs
Database	MongoDB + Mongoose
Authentication	JWT + bcrypt + httpOnly Cookies
Automation	n8n (optional webhook integration)
UI Feedback	react-hot-toast
🌐 Deployment (Vercel)

Push your project to GitHub.

Go to Vercel
.

Import your repository.

Add Environment Variables:

MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret
N8N_WEBHOOK_URL=(optional)


Deploy 🎉

✅ Free hosting with SSL, serverless APIs, and database access.

🧠 How it Works (Flow Diagram)
sequenceDiagram
User ->> Signup API: POST (name, email, password)
Signup API ->> MongoDB: Save hashed password
Signup API ->> JWT: Create token
Signup API ->> Cookie: Set httpOnly cookie
Signup API ->> n8n Webhook: Trigger (optional)
User ->> Login API: POST credentials
Login API ->> JWT: Verify & issue new token
Dashboard ->> Verify API: Validate token & return user data
User ->> Logout API: Clear cookie

📸 Screenshots (Attach in submission)
Page	Screenshot
Signup	

Login	

Dashboard	
👨‍💻 Author

Veer Pardeshi
Full Stack Developer | Java | MERN | Next.js
📧 veer@example.com

🔗 LinkedIn

✅ Assignment Status: COMPLETED 100%

Auth system → ✅ Done

MongoDB → ✅ Connected

JWT → ✅ Implemented securely

Toast UI → ✅ Added

Dark Theme → ✅ Tailwind based

n8n Integration → ✅ Optional webhook support added

🎯 Ready for submission / hosting on Vercel


---

## 💬 Short Summary for You (Viva use karne ke liye)

> “Mera assignment ek full authentication system hai jo Next.js App Router pe based hai.  
> Signup aur login JWT + cookies ke through secure hain.  
> Dashboard protected route hai.  
> maine optional n8n webhook integration bhi add kiya hai — jisse agar webhook URL diya jaye, to har new signup pe n8n automation (like email/slack message) trigger ho sakta hai.”

---

Bhai ye README tu seedha `README.md` file me paste kar de  
aur GitHub pe push kar de 💪  
Phir agar chahe to mai tujhe ek **perfect Vercel deployment setup + sample environmen
