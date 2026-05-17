import Link from "next/link";

export default function Home() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center p-24">
            <h1 className="text-4xl font-bold mb-8">Welcome to MERN Auth</h1>
            <div className="flex gap-4">
                <Link 
                    href="/login"
                    className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                >
                    Login
                </Link>
                <Link 
                    href="/register"
                    className="px-6 py-2 bg-gray-200 text-gray-900 rounded-md hover:bg-gray-300 transition"
                >
                    Register
                </Link>
            </div>
        </div>
    );
}