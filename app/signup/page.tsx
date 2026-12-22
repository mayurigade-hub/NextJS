"use client";
import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useEffect } from "react";

export default function Signup() {
    const router = useRouter();
    const [user, setUser] = React.useState({
        username: "",
        email: "",
        password: "",
    });

    const[ buttonDisabled, setButtonDisabled] = React.useState(false);
    const [loading, setLoading] = React.useState(false);

    const onSignup = async () => {   
        try {
            setLoading(true);
            const response = await axios.post("/api/users/signup", user);
            console.log("Signup response:", response.data);
            if(response.data.success) {
            router.push("/login");
        }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
    if (user.username.length > 0 && user.email.length > 0 && user.password.length > 0) {
        setButtonDisabled(false);
        } else {
        setButtonDisabled(true);
        }
    }, [user]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="text-2xl font-bold mb-4">{loading ? "Loading..." : "Signup"}</h1>
            <input className="mb-2 px-4 py-2 border rounded"
                type="text"
                placeholder="Username"
                value={user.username}
                onChange={(e) => setUser({ ...user, username: e.target.value })}
            />
            <input className="mb-2 px-4 py-2 border rounded"
                type="email"
                placeholder="Email"
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
            />
            <input className="mb-2 px-4 py-2 border rounded"
                type="password"
                placeholder="Password"
                value={user.password}
                onChange={(e) => setUser({ ...user, password: e.target.value })}
            />
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={onSignup}>{ buttonDisabled ? "No Signup" : "Signup" }</button>
            <Link href="/login">Already have an account? Login</Link>
        </div>
    )
}
