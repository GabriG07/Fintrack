import React, { createContext, useContext, useState, useEffect } from 'react'
import type { User, AuthResponse } from '../types'

//Define o formato do contexto (o que fica disponível para os componentes)
interface AuthContextType {
    user: User | null
    loading: boolean
    login: (data: AuthResponse) => void
    logout: () => void
    isAuthenticated: boolean
}

//Cria o contexto (começa com null)
const AuthContext = createContext<AuthContextType | null>(null)

//Provider: envolve toda a aplicação em App.tsx
export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)

    // Ao montar, restaura o usuário do localStorage(persistência entre recargas)
    useEffect(() => {
        const token = localStorage.getItem('accessToken')
        const name = localStorage.getItem('userName')
        const email = localStorage.getItem('userEmail')
        if (token && name && email) setUser({ name, email })
        setLoading(false)
    }, [])

    const login = (data: AuthResponse) => {
        localStorage.setItem('accessToken', data.accessToken)
        localStorage.setItem('refreshToken', data.refreshToken)
        localStorage.setItem('userName', data.name)
        localStorage.setItem('userEmail', data.email)
        setUser({ name: data.name, email: data.email })
    }


    const logout = () => {
        localStorage.clear()
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{user, loading, login, logout, isAuthenticated: !!user}}>
            {children}
        </AuthContext.Provider>
    )
}

//Hook customizado. Uso: const { user,login } = useAuth()
export function useAuth(){
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error("useAuth must be used within AuthProvider")
    return ctx
}