'use client'
import { useState, useEffect } from 'react'
import Sidebar from '@/components/Sidebar'
import { supabase } from '@/lib/supabaseClient'

export default function DashboardLayout({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const checkUser = async () => {
            const { data: { session } } = await supabase.auth.getSession()
            setUser(session?.user || null)
            setLoading(false)
        }
        checkUser()
    }, [])

    if (loading) return <div className="flex h-screen items-center justify-center">Loading...</div>

    return (
        <div className="flex h-screen bg-gray-100">
            <Sidebar user={user} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <header className="flex justify-between items-center py-4 px-6 bg-white border-b-4 border-indigo-600">
                    <div className="flex items-center">
                        <h1 className="text-2xl font-semibold text-gray-800">Library Management</h1>
                    </div>
                    {!user && (
                        <div className="text-sm text-gray-500">
                            Guest Mode
                        </div>
                    )}
                </header>
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-200 p-6">
                    {children}
                </main>
            </div>
        </div>
    )
}
