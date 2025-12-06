// src/app/page.js
export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-950 text-gray-100">
      <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 w-full max-w-md text-center space-y-4 shadow-lg">
        <h1 className="text-3xl font-bold text-teal-400">
          Auth Portal
        </h1>
        <p className="text-gray-400 text-sm">
          Simple sign up / login flow with MongoDB & JWT.
        </p>
        <div className="flex gap-3 justify-center mt-4">
          <a
            href="/login"
            className="px-4 py-2 rounded-md bg-teal-500 hover:bg-teal-600 text-white font-semibold text-sm"
          >
            Login
          </a>
          <a
            href="/signup"
            className="px-4 py-2 rounded-md border border-teal-500 text-teal-400 hover:bg-teal-500/10 text-sm"
          >
            Sign Up
          </a>
        </div>
      </div>
    </main>
  );
}
