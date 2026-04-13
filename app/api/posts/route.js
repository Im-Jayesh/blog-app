import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Post from "@/models/Post";

export async function GET() {
  await connectDB();
  const posts = await Post.find().sort({ createdAt: -1 });
  return NextResponse.json(posts);
}

export async function POST(request) {
  await connectDB();
  const body = await request.json();
  const newPost = await Post.create(body);
  return NextResponse.json(newPost, { status: 201 });
}