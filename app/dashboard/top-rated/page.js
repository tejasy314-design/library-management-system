'use client'
import SectionHeader from '@/components/SectionHeader'
import { Search } from 'lucide-react'
import CategoryCard from '@/components/CategoryCard'

export default function TopRated() {
    const categories = [
        { name: 'Mystery', icon: 'Book' }, // Using Book as placeholder as we don't have all icons matched perfectly yet
        { name: 'Romance', icon: 'Book' },
        { name: 'Science Fiction', icon: 'Telescope' },
        { name: 'Biography', icon: 'Book' },
        { name: 'History', icon: 'Book' },
    ]

    const topPicks = [
        { id: 1, title: 'The Silent Patient', author: 'Alex Michaelides', rating: 5, reviews: 120, color: 'bg-rose-100' },
        { id: 2, title: 'Where the Crawdads Sing', author: 'Delia Owens', rating: 4.8, reviews: 98, color: 'bg-emerald-100' },
        { id: 3, title: 'The Dutch House', author: 'Ann Patchett', rating: 4.5, reviews: 75, color: 'bg-blue-100' },
    ]

    return (
        <div className="p-6 max-w-7xl mx-auto bg-gray-50 min-h-screen">
            {/* ... Header and Categories ... */}

            {/* Top Picks List */}
            <div className="mb-8">
                <SectionHeader title="Top Picks" />
                <div className="space-y-4">
                    {topPicks.map((book, idx) => (
                        <div key={book.id} className="flex items-start bg-white p-3 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className={`w-12 h-16 ${book.color} rounded-sm mr-3 flex-shrink-0 flex items-center justify-center text-xs font-serif font-bold text-gray-600`}>
                                {book.title.charAt(0)}
                            </div>
                            <div className="flex-1">
                                <h4 className="font-semibold text-gray-900 text-sm">{book.title}</h4>
                                <p className="text-xs text-gray-500 mb-1">{book.author}</p>
                                <div className="flex text-yellow-400 text-xs">
                                    {[...Array(5)].map((_, i) => (
                                        <span key={i} className={i < Math.floor(book.rating) ? "" : "text-gray-200"}>★</span>
                                    ))}
                                    <span className="text-gray-400 ml-1">({book.reviews})</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Reviews */}
            <div className="mb-6">
                <SectionHeader title="Reviews" linkText="Load More" />
                <p className="text-xs text-gray-400 mb-4">What people are saying</p>

                <div className="space-y-4">
                    {/* Review 1 */}
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                        <div className="flex items-center mb-2">
                            <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-xs mr-2">SL</div>
                            <div>
                                <div className="text-xs font-bold">Sarah L.</div>
                                <div className="text-xs text-yellow-400">★★★★★</div>
                            </div>
                        </div>
                        <p className="text-sm text-gray-700 mb-1">Could put it down! Amazing plot twist.</p>
                        <div className="flex text-gray-400 text-xs gap-3">
                            <span>👍 35</span>
                            <span>👎 2</span>
                        </div>
                    </div>
                    {/* Review 2 */}
                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                        <div className="flex items-center mb-2">
                            <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center font-bold text-xs mr-2">MK</div>
                            <div>
                                <div className="text-xs font-bold">Mike K.</div>
                                <div className="text-xs text-yellow-400">★★★★★</div>
                            </div>
                        </div>
                        <p className="text-sm text-gray-700 mb-1">One of the best books I read in a long time!</p>
                        <div className="flex text-gray-400 text-xs gap-3">
                            <span>👍 32</span>
                            <span>👎 2</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Staff Picks */}
            <div>
                <SectionHeader title="Staff Picks" />
                <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
                    {/* Featured Staff Pick */}
                    <div className="mb-4 text-center group cursor-pointer">
                        <div className="h-40 w-full bg-slate-200 rounded-lg mb-2 mx-auto flex items-center justify-center text-4xl text-slate-400 font-serif group-hover:bg-slate-300 transition-colors">
                            <span>T</span>
                        </div>
                        <h4 className="font-bold text-gray-800">The Silent Patient by Alex Michaelides</h4>
                    </div>
                    {/* List */}
                    <div className="space-y-3">
                        <div className="flex items-center">
                            <div className="w-8 h-8 bg-blue-100 rounded mr-3 flex items-center justify-center text-xs font-bold text-blue-600">N</div>
                            <div>
                                <p className="text-sm font-bold">The Nightingale</p>
                                <p className="text-xs text-gray-500">Kristin Hannah</p>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <div className="w-8 h-8 bg-amber-100 rounded mr-3 flex items-center justify-center text-xs font-bold text-amber-600">A</div>
                            <div>
                                <p className="text-sm font-bold">The Alchemist</p>
                                <p className="text-xs text-gray-500">Paulo Coelho</p>
                            </div>
                        </div>
                        <div className="flex items-center">
                            <div className="w-8 h-8 bg-red-100 rounded mr-3 flex items-center justify-center text-xs font-bold text-red-600">L</div>
                            <div>
                                <p className="text-sm font-bold">Little Fires Everywhere</p>
                                <p className="text-xs text-gray-500">Celeste Ng</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
