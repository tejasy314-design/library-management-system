'use client'
import SectionHeader from '@/components/SectionHeader'
import { History, RotateCcw, BookDown, User } from 'lucide-react'

export default function Circulation() {
    const actions = [
        { name: 'History', icon: History },
        { name: 'Return', icon: RotateCcw },
        { name: 'Borrow', icon: BookDown },
        { name: 'My Bag', icon: User }, // Assuming 'My Bag' or similar based on icon
    ]

    const bestsellers = [
        { id: 1, title: 'The Silent Patient', author: 'Alex Michaelides', color: 'bg-rose-100' },
        { id: 2, title: 'Little Fires Everywhere', author: 'Celeste Ng', color: 'bg-orange-100' },
        { id: 3, title: 'Ninth House', author: 'Leigh Bardugo', color: 'bg-purple-100' },
    ]

    return (
        <div className="p-6 max-w-7xl mx-auto bg-gray-50 min-h-screen">
            {/* ... Header and Actions ... */}
            <div className="flex items-center mb-6">
                <h1 className="text-xl font-bold text-gray-800 uppercase tracking-wide">Circulation of Books</h1>
            </div>

            {/* Actions */}
            <div className="flex justify-between mb-8 px-4">
                {actions.map(action => {
                    const Icon = action.icon
                    return (
                        <div key={action.name} className="flex flex-col items-center cursor-pointer group">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100 group-hover:border-indigo-500 mb-2 transition-colors">
                                <Icon className="text-gray-600 group-hover:text-indigo-600" size={20} />
                            </div>
                            <span className="text-xs font-medium text-gray-600">{action.name}</span>
                        </div>
                    )
                })}
            </div>

            {/* Readers Recommends */}
            <div className="mb-8">
                <h2 className="text-lg font-bold text-gray-800 mb-4">Current Bestsellers</h2>
                <div className="space-y-4">
                    {bestsellers.map(book => (
                        <div key={book.id} className="flex items-center bg-white p-3 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className={`w-10 h-14 ${book.color} rounded-sm mr-4 flex-shrink-0 flex items-center justify-center text-xs font-bold text-gray-500`}>
                                {book.title.charAt(0)}
                            </div>
                            <div className="flex-1">
                                <h4 className="font-semibold text-gray-900 text-sm">{book.title}</h4>
                                <p className="text-xs text-gray-500">{book.author}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <button className="w-full mt-4 bg-gray-900 text-white py-3 rounded-lg text-sm font-bold uppercase tracking-wider hover:bg-gray-800 transition shadow-lg">
                    See All Bestsellers
                </button>
            </div>

            {/* Reviews */}
            <div className="mb-6">
                <SectionHeader title="What our readers are saying" linkText="Write a review" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                        <div className="flex items-center mb-2">
                            <div className="w-8 h-8 rounded-full bg-pink-100 text-pink-500 flex items-center justify-center font-bold text-xs mr-2">JM</div>
                            <div>
                                <div className="text-xs font-bold">John M.</div>
                                <div className="text-xs text-yellow-400">★★★★★</div>
                            </div>
                        </div>
                        <p className="text-sm text-gray-700 font-medium mb-1">I loved this book!</p>
                        <div className="flex text-gray-400 text-xs gap-3 mt-2">
                            <span>👍 52</span>
                            <span>👎 2</span>
                        </div>
                    </div>
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                        <div className="flex items-center mb-2">
                            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-500 flex items-center justify-center font-bold text-xs mr-2">EK</div>
                            <div>
                                <div className="text-xs font-bold">Emily K.</div>
                                <div className="text-xs text-yellow-400">★★★★☆</div>
                            </div>
                        </div>
                        <p className="text-sm text-gray-700 font-medium mb-1">Couldn't put it down</p>
                        <div className="flex text-gray-400 text-xs gap-3 mt-2">
                            <span>👍 22</span>
                            <span>👎 2</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* New Release Promo */}
            <div className="bg-gradient-to-br from-purple-500 to-indigo-600 h-64 rounded-xl flex items-center justify-center relative overflow-hidden shadow-lg">
                <div className="absolute top-0 left-0 w-full h-full bg-white opacity-10 rotate-45 transform scale-150"></div>
                <div className="text-center z-10 text-white">
                    <h3 className="text-2xl font-bold mb-2">New Release</h3>
                    <p className="text-indigo-100 mb-6">Check out the latest addition to our collection.</p>
                    <button className="bg-white text-indigo-600 px-6 py-2 rounded-full font-bold shadow-sm hover:scale-105 transition-transform">View Details</button>
                </div>
            </div>

            {/* Search footer */}
            <div className="mt-6">
                <label className="text-xs font-bold text-gray-500 uppercase">Enter book title for search</label>
                <input type="text" placeholder="Please Enter" className="w-full border-b border-gray-300 py-2 mt-1 focus:outline-none focus:border-indigo-600" />
            </div>

            <div className="mt-6">
                <label className="text-xs font-bold text-gray-500 uppercase">Filter by</label>
                <div className="flex gap-4 mt-2">
                    <span className="text-sm font-medium border border-gray-300 px-3 py-1 rounded-md">Author</span>
                    <span className="text-sm font-medium border border-gray-300 px-3 py-1 rounded-md">Genre</span>
                    <span className="text-sm font-medium border border-gray-300 px-3 py-1 rounded-md">Rating</span>
                </div>
            </div>

        </div>
    )
}
