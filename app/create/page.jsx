import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import BlogForm from "@/components/BlogForm";

export default async function CreatePostPage() {
  const session = await getServerSession();

  // If not logged in, kick them to the sign-in page immediately
  if (!session) {
    redirect("/api/auth/signin");
  }

  return (
    <div className="max-w-2xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-6 text-black dark:text-white transition-colors">
        Write a New Blog
      </h1>
      <BlogForm />
    </div>
  );
}