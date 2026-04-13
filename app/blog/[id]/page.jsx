import connectDB from "@/lib/mongodb";
import Post from "@/models/Post";
import { notFound } from "next/navigation";

// Requirement Check: ISR (Regenerates every 60 seconds)
export const revalidate = 60;

export default async function FullPostPage({ params }) {
  await connectDB();
  
  // Await params for Next.js 15+
  const { id } = await params;
  
  let post;
  try {
    post = await Post.findById(id);
  } catch (error) {
    return notFound();
  }

  if (!post) return notFound();

  return (
    <article className="max-w-3xl mx-auto p-10 min-h-screen">
      <header className="mb-8">
        <h1 className="text-5xl font-black mb-4 leading-tight">{post.title}</h1>
        <div className="text-sm opacity-50 font-mono">
          Published on: {new Date(post.createdAt).toLocaleDateString()}
        </div>
      </header>
      
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <p className="whitespace-pre-wrap text-lg leading-relaxed text-gray-800 dark:text-gray-200">
          {post.content}
        </p>
      </div>
      
      <footer className="mt-12 pt-6 border-t dark:border-gray-800">
        <a href="/blog" className="text-blue-600 hover:underline">← Back to all posts</a>
      </footer>
    </article>
  );
}