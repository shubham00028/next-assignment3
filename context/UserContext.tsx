"use client"

import { createContext, useContext, useState, ReactNode } from "react"

interface User {
    name: string,
    email: string
}

interface UserContextType {
    user: User | null,
    updateUser: (userData: User | null) => void
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>({
        name: "Guest User", 
        email: "guest@example.com"
    })

    const updateUser = (userData: User | null) => {
        setUser(userData)
    }

    return (
        <UserContext.Provider value={{ user, updateUser }}>
            {children}
        </UserContext.Provider>
    )
}

export function useUser() {
    const context = useContext(UserContext)
    if (!context) {
        throw new Error("useUSer must be used within a UserProvider")
    }
    return context
}