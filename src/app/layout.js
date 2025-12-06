// src/app/layout.js
import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "Auth App",
  description: "Signup / Login Assignment",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-gray-100 min-h-screen">
        {/* 🔔 Toast container */}
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "#0f172a",
              color: "#e5e7eb",
              border: "1px solid #22c55e33",
            },
            success: {
              iconTheme: {
                primary: "#22c55e",
                secondary: "#0f172a",
              },
            },
            error: {
              iconTheme: {
                primary: "#ef4444",
                secondary: "#0f172a",
              },
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}
