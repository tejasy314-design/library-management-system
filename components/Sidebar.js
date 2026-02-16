'use client'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'
import { LayoutDashboard, BookOpen, Library, Repeat, Star, MessageSquare, LogOut, User } from 'lucide-react'

export default function Sidebar({ user }) {
    const router = useRouter()
    const pathname = usePathname()

    const handleSignOut = async () => {
        await supabase.auth.signOut()
        router.push('/')
    }

    const isActive = (path) => pathname === path ? 'bg-indigo-50 text-indigo-600' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'

    const navItems = [
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { name: 'My Bookstore', href: '/dashboard/bookstore', icon: BookOpen },
        { name: 'List of Books', href: '/dashboard/books', icon: Library },
        { name: 'Circulation', href: '/dashboard/circulation', icon: Repeat },
        { name: 'Top Rated', href: '/dashboard/top-rated', icon: Star },
        { name: 'Feedback', href: '/dashboard/feedback', icon: MessageSquare },
    ];

    return (
        <div className="flex flex-col w-64 bg-white border-r border-gray-200 min-h-screen">
            <div className="flex items-center justify-center h-16 border-b border-gray-200">
                <span className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <BookOpen className="w-6 h-6 text-indigo-600" />
                    LMS
                </span>
            </div>
            <div className="flex-1 flex flex-col overflow-y-auto pt-4">
                <nav className="flex-1 px-4 space-y-1">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`${isActive(item.href)} group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors`}
                            >
                                <Icon className={`mr-3 flex-shrink-0 h-5 w-5 ${pathname === item.href ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-500'}`} />
                                {item.name}
                            </Link>
                        )
                    })}
                </nav>

                <div className="p-4 border-t border-gray-200">
                    {user ? (
                        <>
                            <div className="flex items-center mb-4 px-3">
                                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                                    <User size={16} />
                                </div>
                                <div className="ml-3 overflow-hidden">
                                    <p className="text-sm font-medium text-gray-900 truncate" title={user.email}>{user.email}</p>
                                    <p className="text-xs text-gray-500">Admin</p>
                                </div>
                            </div>
                            <button
                                onClick={handleSignOut}
                                className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                            >
                                <LogOut className="w-4 h-4 mr-2" />
                                Sign Out
                            </button>
                        </>
                    ) : (
                        <div className="space-y-3">
                            <div className="flex items-center px-3 mb-2">
                                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                                    <User size={16} />
                                </div>
                                <div className="ml-3">
                                    <p className="text-sm font-medium text-gray-900">Guest</p>
                                </div>
                            </div>
                            <Link
                                href="/auth/signin"
                                className="w-full flex items-center justify-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                            >
                                Sign In
                            </Link>
                            <Link
                                href="/"
                                className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                            >
                                <LogOut className="w-4 h-4 mr-2" />
                                Log Out
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
