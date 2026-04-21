import { connectDB } from "@/lib/connectDB";
import bcrypt from "bcrypt";
import { NextResponse } from "next/server";
export const POST = async (request) => {
  const newUser = await request.json();

  try {
    const db = await connectDB();
    const userCollection = db.collection("users");
    const exist = await userCollection.findOne({ email: newUser.email });

    if (exist) {
      return NextResponse.json({ message: "User already exists" }, { status: 409 });
    }

    const hashedPassword = bcrypt.hashSync(newUser.password, 14);
    await userCollection.insertOne({ ...newUser, password: hashedPassword });

    return NextResponse.json({ message: "User Created" }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "Something Went Wrong", error: error.message },
      { status: 500 }
    );
  }
};
