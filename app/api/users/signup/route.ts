import { connectToDatabase } from "@/dbConfig/dbConfig";
import { NextResponse, NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import User from "@/models/userModel";

export async function POST(request: NextRequest) {
    try {
        await connectToDatabase();
        const reqBody = await request.json();
        const { username, email, password } = reqBody;
        const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

        if (typeof username !== "string" || !username.trim() || !normalizedEmail || typeof password !== "string" || !password) {
            return NextResponse.json({ message: "Username, email, and password are required" }, { status: 400 });
        }

        // Check if the user already exists
        const existingUser = await User.findOne({ email: normalizedEmail });
        if (existingUser) {
            return NextResponse.json({ message: "User already exists" }, { status: 400 });
        }

        // Hash the password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create the new user
        const newUser = new User({
            username: username.trim(),
            email: normalizedEmail,
            password: hashedPassword
        });

        const savedUser = await newUser.save();

        return NextResponse.json({ 
            message: "User created successfully",
            success: true,
            savedUser
        });

    } catch (error) {
        console.error(error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}
