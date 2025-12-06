
import { NextResponse } from "next/server";

export async function POST() {
  try {
    const res = NextResponse.json(
      { success: true, message: "Logged out successfully" },
      { status: 200 }
    );

    //Clear the JWT cookie
    res.cookies.set("token", "", {
      httpOnly: true,
      sameSite: "strict",
      path: "/",
      expires: new Date(0), // expire immediately
    });

    return res;
  } catch (error) {
    console.error("Logout error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
