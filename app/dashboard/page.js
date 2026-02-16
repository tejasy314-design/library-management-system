'use client'
import { useState } from 'react'
import SectionHeader from '@/components/SectionHeader'
import CategoryCard from '@/components/CategoryCard'
import BookCard from '@/components/BookCard'
import { Search } from 'lucide-react'

export default function Dashboard() {
    const [searchTerm, setSearchTerm] = useState('')

    const categories = [
        { name: 'Fiction', icon: 'Book', count: '10,000+' },
        { name: 'Non-Fiction', icon: 'Telescope', count: '5,000+' },
        { name: 'Sci-Fi', icon: 'Flask', count: '1,200+' },
        { name: 'Drama', icon: 'Theater', count: '800+' },
    ]

    const topReview = {
        user: 'Sarah M.',
        rating: 5,
        review: 'The library management system is a game changer! So easy to use.',
        likes: 23,
        dislikes: 1
    }

    const newReleases = [
        { id: 1, title: 'The Testaments', author: 'Margaret Atwood', image: '', rating: 4.5, color: 'bg-indigo-100', showPrice: true, price: '899' },
        { id: 2, title: 'The Water Dancer', author: 'Ta-Nehisi Coates', image: '', rating: 4.2, color: 'bg-orange-100', showPrice: true, price: '750' },
        { id: 3, title: 'Talking to Strangers', author: 'Malcolm Gladwell', image: '', rating: 4.8, color: 'bg-teal-100', showPrice: true, price: '699' },
    ]

    return (
        <div className="p-6 max-w-7xl mx-auto bg-gray-50 min-h-screen">
            {/* ... Header ... */}

            {/* ... Categories ... */}

            {/* Top Reviews */}
            <div className="mb-8">
                <SectionHeader title="Top Reviews" linkText="See more" />
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center text-white text-xs font-bold">SM</div>
                            <span className="text-sm font-semibold text-gray-900">{topReview.user}</span>
                        </div>
                        <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                                <span key={i} className="text-xs">★</span>
                            ))}
                        </div>
                    </div>
                    <p className="text-gray-600 text-sm mb-3">{topReview.review}</p>
                    <div className="flex space-x-4 text-xs text-gray-400">
                        <span className="flex items-center">👍 {topReview.likes}</span>
                        <span className="flex items-center">👎 {topReview.dislikes}</span>
                    </div>
                </div>
            </div>

            {/* New Releases */}
            <div>
                <SectionHeader title="New Releases" />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {newReleases.map(book => (
                        <BookCard key={book.id} {...book} />
                    ))}
                </div>
            </div>
        </div>
    )
}
