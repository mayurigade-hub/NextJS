"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function UserProfile() {
    const [data, setData] = useState("nothing");
    const router = useRouter();
    const logout = async () => {
        try {
            const response = await axios.get("/api/users/logout");
            console.log("Logout response:", response.data);
            if (response.data.success) {
                router.push("/login");
            }
        } catch (error) {
            console.error(error);
        }
    };

    const fetchUserData = async () => {
        try {
            const response = await axios.get("/api/users/me");
            console.log("User data:", response.data);
            setData(response.data.user._id);
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="text-2xl font-bold mb-4">User Profile</h1>

            <p className="text-lg">Welcome to your profile!</p>

            <h2> { data === "nothing" ? "No user data available" : <Link href={`/user/${data}`}></Link> }  { data } </h2>

            <button onClick={() => { logout() }} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                LogOut
            </button>

            <button onClick={ fetchUserData } className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded">
                Fetch User Data
            </button>
        </div>
    )
}
