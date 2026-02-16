'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'
import SectionHeader from '@/components/SectionHeader'
import { Search } from 'lucide-react'

export default function BooksPage() {
    const [books, setBooks] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchBooks = async () => {
            setLoading(true)
            const { data, error } = await supabase.from('books').select('*').order('created_at', { ascending: false })
            if (!error) setBooks(data || [])
            setLoading(false)
        }
        fetchBooks()
    }, [])

    const categories = ['Fiction', 'Non-Fiction', 'Sci-Fi', 'Mystery']

    const topPicks = [
        { id: 1, title: 'The God of Small Things', author: 'Arundhati Roy', color: 'bg-orange-100' },
        { id: 2, title: 'Midnight\'s Children', author: 'Salman Rushdie', color: 'bg-blue-100' },
        { id: 3, title: 'Train to Pakistan', author: 'Khushwant Singh', color: 'bg-red-100' },
        { id: 4, title: 'The Guide', author: 'R.K. Narayan', color: 'bg-green-100' },
    ]

    const readerReviews = [
        { id: 1, user: 'Rohan', rating: 5, review: 'A masterpiece of Indian literature!', likes: 45, dislikes: 1 },
        { id: 2, user: 'Priya', rating: 4, review: 'Very touching story.', likes: 28, dislikes: 3 },
    ]

    const localBooks = [
        { id: 1, title: 'Wings of Fire', author: 'A.P.J. Abdul Kalam', price: 499, rating: 4.9, available: true, color: 'bg-yellow-100' },
        { id: 2, title: 'The White Tiger', author: 'Aravind Adiga', price: 399, rating: 4.5, available: true, color: 'bg-orange-100' },
        { id: 3, title: 'Interpreter of Maladies', author: 'Jhumpa Lahiri', price: 299, rating: 4.7, available: true, color: 'bg-emerald-100' },
        { id: 4, title: 'A Suitable Boy', author: 'Vikram Seth', price: 899, rating: 4.6, available: false, color: 'bg-rose-100' },
        { id: 5, title: 'Five Point Someone', author: 'Chetan Bhagat', price: 199, rating: 4.2, available: true, color: 'bg-cyan-100' },
    ]

    return (
        <div className="p-6 max-w-7xl mx-auto bg-gray-50 min-h-screen">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-xl font-bold text-gray-800 uppercase tracking-wide">List of Books</h1>
                <div className="flex space-x-2">
                    <button className="p-2 rounded-full hover:bg-gray-200"><Search size={20} className="text-gray-500" /></button>
                </div>
            </div>

            {/* Categories */}
            <div className="flex gap-4 overflow-x-auto pb-2 mb-6">
                {categories.map(cat => (
                    <div key={cat} className="flex flex-col items-center min-w-[60px]">
                        <div className="w-12 h-10 bg-white rounded-md flex items-center justify-center shadow-sm mb-1 border border-gray-100">
                            <span className="text-xs font-bold text-indigo-600">Aa</span>
                        </div>
                        <span className="text-[10px] text-center text-gray-600">{cat}</span>
                    </div>
                ))}
            </div>

            {/* Top Picks */}
            <div className="mb-8">
                <SectionHeader title="Top Picks" />
                <div className="space-y-3">
                    {topPicks.map(book => (
                        <div key={book.id} className="flex items-center bg-white p-2 rounded-lg shadow-sm border border-gray-100">
                            <div className={`w-10 h-10 rounded-full ${book.color} flex items-center justify-center mr-3 text-xs font-bold text-gray-600 font-serif`}>
                                {book.title.charAt(0)}
                            </div>
                            <div className="flex-1">
                                <h4 className="font-semibold text-gray-900 text-sm">{book.title}</h4>
                                <p className="text-xs text-gray-500">{book.author}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Reader Reviews */}
            <div className="mb-8">
                <SectionHeader title="Reader Reviews" />
                <div className="flex gap-4 overflow-x-auto pb-2">
                    {readerReviews.map(review => (
                        <div key={review.id} className="bg-white p-4 rounded-lg shadow-sm min-w-[200px] border border-gray-100">
                            <div className="flex items-center mb-2">
                                <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs mr-2">{review.user.charAt(0)}</div>
                                <div>
                                    <div className="text-xs font-bold">{review.user}</div>
                                    <div className="text-[10px] text-yellow-400">★★★★★</div>
                                </div>
                            </div>
                            <p className="text-xs text-gray-700 font-medium mb-2">{review.review}</p>
                            <div className="flex text-gray-400 text-[10px] gap-3">
                                <span>👍 {review.likes}</span>
                                <span>👎 {review.dislikes}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Best Selling Banner */}
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg p-6 py-8 mb-8 text-center flex items-center justify-center shadow-lg">
                <div>
                    <h3 className="text-xl font-bold text-white mb-2">Monsoon Sale!</h3>
                    <p className="text-blue-100 text-sm">Get 20% off on all Indian Classics</p>
                </div>
            </div>

            {/* New Releases (from Supabase or Mock) */}
            <div>
                <SectionHeader title="New Releases" />
                <div className="space-y-4">
                    {loading ? (
                        <p className="text-sm text-gray-500">Loading...</p>
                    ) : books.length > 0 ? (
                        books.map(book => (
                            <div key={book.id} className="flex items-center bg-white p-3 rounded-lg shadow-sm">
                                <div className="w-10 h-14 bg-gray-200 rounded-sm mr-4 flex-shrink-0"></div>
                                <div className="flex-1">
                                    <h4 className="font-semibold text-gray-900 text-sm">{book.title}</h4>
                                    <p className="text-xs text-gray-500">{book.author}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                        // Fallback mocks if no books in DB
                        localBooks.map(book => (
                            <div key={book.id} className="flex items-center bg-white p-3 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                <div className={`w-16 h-24 ${book.color} rounded-md mr-4 flex-shrink-0 flex items-center justify-center text-gray-500 font-serif text-2xl`}>
                                    {book.title.charAt(0)}
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h4 className="font-semibold text-gray-900 text-base">{book.title}</h4>
                                            <p className="text-sm text-gray-500">{book.author}</p>
                                        </div>
                                        <div className="font-bold text-indigo-600">₹{book.price}</div>
                                    </div>

                                    <div className="flex items-center mt-1 mb-2">
                                        <div className="flex text-yellow-400 text-xs mr-2">
                                            {'★'.repeat(Math.floor(book.rating))}
                                            <span className="text-gray-300">{'★'.repeat(5 - Math.floor(book.rating))}</span>
                                        </div>
                                        <span className="text-xs text-gray-400">{book.rating}</span>
                                    </div>

                                    <div className="mt-2 text-right">
                                        {book.available ? (
                                            <button
                                                className="px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded-full hover:bg-indigo-700 transition"
                                            >
                                                Borrow
                                            </button>
                                        ) : (
                                            <span className="px-3 py-1 bg-red-100 text-red-600 text-xs font-bold rounded-full">Out of Stock</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Search/Filter Footer */}
            <div className="mt-8">
                <label className="text-xs font-bold text-gray-500 uppercase block mb-2">Sort Books By</label>
                <div className="flex gap-2">
                    <button className="px-3 py-1 border border-gray-300 rounded text-xs font-medium bg-white text-gray-700">Title</button>
                    <button className="px-3 py-1 border border-gray-300 rounded text-xs font-medium bg-white text-gray-700">Author</button>
                    <button className="px-3 py-1 border border-gray-300 rounded text-xs font-medium bg-white text-gray-700">Genre</button>
                </div>
            </div>
            <div className="mt-6">
                <label className="text-xs font-bold text-gray-500 uppercase block mb-1">Search Books</label>
                <input type="text" placeholder="Please Enter" className="w-full border-b border-gray-300 py-2 text-sm focus:outline-none focus:border-indigo-600 bg-transparent" />
            </div>
        </div>
    )
}
