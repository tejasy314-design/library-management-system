'use client'
import { useState } from 'react'
import SectionHeader from '@/components/SectionHeader'
import BookCard from '@/components/BookCard'
import { Search } from 'lucide-react'

export default function MyBookstore() {
    const [filter, setFilter] = useState('Thriller')

    const filters = ['Thriller', 'Romance', 'Science Fiction', 'Mystery']

    const topPicks = [
        { id: 1, title: 'Verity', author: 'Colleen Hoover', image: '', rating: 4.5, color: 'bg-emerald-100' },
        { id: 2, title: 'It Ends with Us', author: 'Colleen Hoover', image: '', rating: 4.8, color: 'bg-rose-100' },
        { id: 3, title: 'Ugly Love', author: 'Colleen Hoover', image: '', rating: 4.2, color: 'bg-sky-100' },
    ]

    const newArrivals = [
        { id: 1, title: 'Atomic Habits', author: 'James Clear', image: '', rating: 4.9, price: '599', showPrice: true, color: 'bg-amber-100' },
        { id: 2, title: 'Psychology of Money', author: 'Morgan Housel', image: '', rating: 4.7, price: '399', showPrice: true, color: 'bg-green-100' },
        { id: 3, title: 'Ikigai', author: 'Héctor García', image: '', rating: 4.6, price: '450', showPrice: true, color: 'bg-blue-100' },
    ]

    return (
        <div className="p-6 max-w-7xl mx-auto bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                {/* Search Bar - styled like the design */}
                <div className="relative w-full max-w-md">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search size={18} className="text-gray-400" />
                    </span>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:text-sm"
                        placeholder="Search Books..."
                    />
                </div>
                <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold ml-4">
                    A
                </div>
            </div>

            <div className="mb-6">
                <div className="bg-gradient-to-r from-indigo-500 to-purple-600 h-40 rounded-xl flex items-center justify-between px-8 text-white shadow-lg relative overflow-hidden">
                    <div className="z-10">
                        <h2 className="text-2xl font-bold mb-2">Best Seller of the Week</h2>
                        <p className="text-indigo-100 mb-4">Discover the books everyone is talking about.</p>
                        <button className="bg-white text-indigo-600 px-4 py-2 rounded-lg text-sm font-bold shadow-sm hover:bg-indigo-50 transition">Check it out</button>
                    </div>
                    <div className="hidden md:block w-32 h-48 bg-white/20 rotate-12 absolute right-16 -bottom-10 rounded-lg backdrop-blur-sm border border-white/30"></div>
                </div>
            </div>

            {/* Filters */}
            <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-700 mb-3">Filter by genre</h3>
                <div className="flex gap-2 overflow-x-auto pb-2">
                    {filters.map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-2 rounded-full text-sm whitespace-nowrap ${filter === f ? 'bg-indigo-600 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'}`}
                        >
                            {f}
                        </button>
                    ))}
                </div>
            </div>

            {/* Top picks */}
            <div className="mb-6">
                <SectionHeader title="Top picks for you" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {topPicks.map(book => (
                        <div key={book.id} className="flex bg-white p-3 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className={`w-16 h-24 ${book.color} rounded-md mr-4 flex-shrink-0 flex items-center justify-center text-gray-500 font-serif text-xl`}>
                                {book.title.charAt(0)}
                            </div>
                            <div className="py-1">
                                <h4 className="font-semibold text-gray-900 line-clamp-1">{book.title}</h4>
                                <p className="text-sm text-gray-500 mb-2">{book.author}</p>
                                <div className="flex text-yellow-400">
                                    {[...Array(5)].map((_, i) => (
                                        <span key={i} className="text-xs">
                                            {i < Math.floor(book.rating) ? '★' : <span className="text-gray-200">★</span>}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* New Arrivals */}
            <div>
                <SectionHeader title="New Arrivals" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {newArrivals.map(book => (
                        <BookCard key={book.id} {...book} />
                    ))}
                </div>
            </div>

            {/* Newsletter */}
            <div className="mt-8 bg-white p-6 rounded-xl border border-gray-100">
                <h3 className="font-bold text-gray-800 mb-2">Subscribe to our Newsletter</h3>
                <div className="flex gap-2">
                    <input
                        type="email"
                        placeholder="Please Enter"
                        className="flex-1 border-b border-gray-300 py-2 focus:outline-none focus:border-indigo-600"
                    />
                </div>
            </div>
        </div>
    )
}
