import { NextResponse } from "next/server";

export async function GET() {
    try {
        const response = NextResponse.json({ message: "Logout successful", success: true });
        response.cookies.set("token", "", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            expires: new Date(0),
        });
        return response;
    } catch (error) {
        console.error("Logout failed:", error);
        return NextResponse.json({ message: "Unable to log out right now" }, { status: 500 });
    }
}
