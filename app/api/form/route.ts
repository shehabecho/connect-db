import { NextResponse } from "next/server";
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;

if (!mongoose.connection.readyState) {
  await mongoose.connect(MONGODB_URI);
}

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
});
const User = mongoose.models.User || mongoose.model("User", UserSchema);

export async function POST(req: Request) {
  const body = await req.json();
  const user = new User(body);
  await user.save();
  return NextResponse.json({ success: true });
}
