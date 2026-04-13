import { getServerSession } from "next-auth";
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';
import { signOut } from "next-auth/react"; // Only if you make this a client component, otherwise we use a signout link

export default async function Home() {
  const session = await getServerSession();

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-6 text-center bg-white text-black dark:bg-gray-900 dark:text-gray-100 transition-colors duration-300">
      <div className="absolute top-6 right-6">
        <ThemeToggle />
      </div>
      
      <header className="mb-10">
        <h1 className="text-6xl font-black mb-4 tracking-tighter">Employer Blog</h1>
        <p className="text-lg opacity-70">Next.js Advanced Implementation</p>
      </header>

      {/* Logic for Logged In User */}
      {session ? (
        <div className="space-y-6">
          <p className="text-green-600 dark:text-green-400 font-medium">
            Welcome back, <span className="font-bold">{session.user.email}</span>
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/blog" className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition shadow-lg">
              View Blog (SSR)
            </Link>
            <Link href="/create" className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition shadow-lg">
              Create New Post
            </Link>
            <Link href="/api/auth/signout" className="px-8 py-3 border border-red-500 text-red-500 rounded-xl font-bold hover:bg-red-50 transition">
              Sign Out
            </Link>
          </div>
        </div>
      ) : (
        /* Logic for Logged Out User */
        <div className="space-y-6">
          <p className="text-gray-500">Sign in to contribute to the blog.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/blog" className="px-8 py-3 bg-gray-200 text-gray-800 dark:bg-gray-800 dark:text-gray-200 rounded-xl font-bold hover:opacity-80 transition">
              View Blog (Guest)
            </Link>
            <Link href="/api/auth/signin" className="px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition shadow-lg">
              Login with GitHub
            </Link>
          </div>
        </div>
      )}

      <footer className="mt-20 opacity-30 text-xs">
        Assignment 2 • App Router • SSR • ISR • NextAuth • Zustand
      </footer>
    </main>
  );
}