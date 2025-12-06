import { NextResponse } from "next/server";
import { connectDb } from "@/lib/db";
import User from "@/models/User";
import jwt from "jsonwebtoken";
import bcrypt from 'bcryptjs'

export async function POST(request)
{
    try {
        const body = await request.json();
        const {name, email, password} = body;

        // Basic validation
    if (!name || !email || !password) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

     if (password.length < 6) {
      return NextResponse.json(
        {
          success: false,
          message: "Password must be at least 6 characters long",
        },
        { status: 400 }
      );
    }

    await connectDb();

    //Checking existing user
    const existingUser = await User.findOne({email});
     if (existingUser) {
      return NextResponse.json(
        { success: false, message: "Email already registered" },
        { status: 400 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });


    //Creating JWT Token
    const token = jwt.sign({
        id: user._id,
        email: user.email,
        name: user.name,
    },
process.env.JWT_SECRET,
{expiresIn: "7d"});

 const res = NextResponse.json(
      {
        success: true,
        message: "User registered successfully",
        user: {
          name: user.name,
          email: user.email,
        },
      },
      { status: 201 }
    );

    // Set cookie
    res.cookies.set("token", token, {
      httpOnly: true,
      sameSite: "strict",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });

    return res;

    } catch (error) {
        console.error("Signup error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
    }
}