import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8 text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-3">
          Task Management
        </h1>
        <p className="text-slate-600 mb-6">
          A simple task manager with authentication and user-specific tasks.
        </p>
        <div className="flex flex-col gap-3">
          <Link
            href="/signup"
            className="rounded-xl bg-primary px-4 py-3 text-white font-semibold hover:bg-blue-700 transition"
          >
            Create Account
          </Link>
          <Link
            href="/login"
            className="rounded-xl border border-slate-200 px-4 py-3 text-slate-700 font-semibold hover:bg-slate-100 transition"
          >
            Login
          </Link>
        </div>
      </div>
    </main>
  );
}
