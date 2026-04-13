import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Post from "@/models/Post";

export async function DELETE(request, { params }) {
  await connectDB();
  const { id } = await params;
  await Post.findByIdAndDelete(id);
  return NextResponse.json({ message: "Post deleted" });
}

export async function PUT(request, { params }) {
  await connectDB();
  const { id } = await params;
  const body = await request.json();
  const updatedPost = await Post.findByIdAndUpdate(id, body, { new: true });
  return NextResponse.json(updatedPost);
}