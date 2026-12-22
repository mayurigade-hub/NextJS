import { connectToDatabase } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { NextResponse, type NextRequest } from "next/server";

export async function POST(request: NextRequest) {
    try {
        await connectToDatabase();

        const { email, password } = await request.json();
        if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
            return NextResponse.json(
                { message: "Email and password are required" },
                { status: 400 },
            );
        }

        const normalizedEmail = email.trim().toLowerCase();
        const escapedEmail = normalizedEmail.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const existingUser = await User.findOne({
            email: { $regex: `^${escapedEmail}$`, $options: "i" },
        });

        if (!existingUser || !(await bcrypt.compare(password, existingUser.password))) {
            return NextResponse.json(
                { message: "Email or password is incorrect. If you do not have an account, sign up first." },
                { status: 401 },
            );
        }

        const jwtSecret = process.env.JWT_SECRET;
        if (!jwtSecret) {
            throw new Error("JWT_SECRET is not configured");
        }

        const token = jwt.sign(
            {
                id: existingUser._id.toString(),
                username: existingUser.username,
                email: existingUser.email,
            },
            jwtSecret,
            { expiresIn: "1d" },
        );

        const response = NextResponse.json({ message: "Login successful", success: true });
        response.cookies.set("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24,
        });

        return response;
    } catch (error) {
        console.error("Login failed:", error);
        return NextResponse.json({ message: "Unable to log in right now" }, { status: 500 });
    }
}
