"use client"

import Link from "next/link"
import { useUser } from "@/context/UserContext"

export default function Navbar() {
    const { user } = useUser()

    return (
        <header className="bg-slate-900 text-white shadow-sm">
            <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <Link href="/" prefetch={true} className="font-bold text-lg hover:text-blue-400">
                        NextApp
                    </Link>
                    <Link href="/dashboard" prefetch={true} className="text-sm hover:text-blue-400">
                        Dashboard
                    </Link>
                    <Link href="/news" prefetch={true} className="text-sm hover:text-blue-400">
                        News (ISR)
                    </Link>
                    <Link href="/login" prefetch={true} className="text-sm hover:text-blue-400">
                        Login
                    </Link>
                </div>

                <div className="text-sm bg-slate-500 px-1.5 py-1.5 rounded-full border border-slate-700">
                    {user ? `Welcome, ${user.name}` : "Not Logged In"}
                </div>
            </nav>
        </header>
    )
}