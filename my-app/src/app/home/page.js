"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function Home() { 
    const [user, setUser] = useState(null);
    const router = useRouter();

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const response = await axios.get("http://localhost:5000/auth-check", {
                    withCredentials: true
                });
                if (response.data.authenticated) {
                    setUser(response.data.user);
                }
            } catch (error) {
                router.push("/login");
            }
        };
        
        checkAuth();
    }, [router]);

    // Don't render the page content if the user isn't loaded yet to prevent flashing
    // before the redirect happens.
    if (!user) return null;

    return (
        <div className="flex min-h-screen flex-col items-center justify-center p-24">
            <h1 className="text-4xl font-bold mb-8">Welcome to the Home page, {user?.email}</h1>
            <p className="text-lg">You are successfully logged in and authenticated!</p>
        </div>
    );
}