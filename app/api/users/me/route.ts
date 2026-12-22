import { getDataFromToken } from "@/helpers/getDataFromToken";
import { NextResponse, type NextRequest } from "next/server";
import { connectToDatabase } from "@/dbConfig/dbConfig";
import User from "@/models/userModel";

connectToDatabase();

export async function GET(request: NextRequest) {
    try {
        const userId = getDataFromToken(request);
        const user = await User.findById(userId).select("-password");
        return NextResponse.json({ 
            message: "User data fetched successfully",
            success: true,
            user
         });
    }catch(error) {
        console.error("Error fetching user data:", error);
        return NextResponse.json({ message: "Unable to fetch user data" }, { status: 500 });
    }
}