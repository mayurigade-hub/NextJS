"use client";
import Link from "next/link";
import React from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useEffect } from "react";

export default function Login() {
    const router = useRouter();
    const [user, setUser] = React.useState({
        email: "",
        password: "",
    });

    const [buttonDisabled, setButtonDisabled] = React.useState(false);
    const [loading, setLoading] = React.useState(false);

    const onLogin = async () => { 
        try {
            setLoading(true);
            const response = await axios.post("/api/users/login", user);
            console.log("Login response:", response.data);
            if(response.data.success) {
            router.push("/profile");
        }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
    if (user.email.length > 0 && user.password.length > 0) {
        setButtonDisabled(false);
        } else {
        setButtonDisabled(true);
        }
    }, [user]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className="text-2xl font-bold mb-4">{loading ? "Logging in..." : "Login"}</h1>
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
            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" onClick={onLogin}> { buttonDisabled ? "Disabled" : "Login" }</button>
            <Link href="/signup">Don't have an account? Signup</Link>
        </div>
    )
}
