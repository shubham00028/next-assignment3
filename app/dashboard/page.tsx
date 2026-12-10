"use client"

import { useRouter } from "next/navigation"
import { useUser } from "@/context/UserContext"

export default function DashboardPage() {
    const { user, updateUser} = useUser()
    const router = useRouter()

    const handleLogout = () => {
        document.cookie = "auth_token=; path=/; max-age=0"
        updateUser(null)
        router.push("/login")
    }
    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-8">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-3xl font-bold text-slate-900">Protected Dashboard</h1>
                <button onClick={handleLogout} className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors cursor-pointer">Logout</button>
            </div>
            <p className="text-slate-600 mb-6">
                You can only see this page because your <code className="bg-slate-100 px-1.5 rounded">auth_token</code> cookie is valid.
            </p>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-5">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-3">
                    Logged-in User (from Context API)
                </h2>
                <p className="text-slate-800"><strong>Name:</strong> {user?.name ?? "N/A"}</p>
                <p className="text-slate-800"><strong>Email:</strong> {user?.email ?? "N/A"}</p>
            </div>
        </div>
    )
}