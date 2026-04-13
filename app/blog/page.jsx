import connectDB from "@/lib/mongodb";
import Post from "@/models/Post";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function BlogListing() {
  await connectDB();
  const posts = await Post.find();

  return (
    <div className="max-w-4xl mx-auto p-10">
      <h1 className="text-4xl font-bold mb-8">Latest Articles</h1>
      <div className="grid gap-6">
        {posts.map((post) => (
        <Link href={`/blog/${post._id.toString()}`} key={post._id.toString()}>
            <div className="p-6 border rounded-xl hover:border-blue-500 transition-all cursor-pointer">
            <h2 className="text-2xl font-bold">{post.title}</h2>
            {/* ... */}
            </div>
        </Link>
        ))}
      </div>
    </div>
  );
}