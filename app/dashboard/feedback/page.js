'use client'
import { useState } from 'react'
import { MessageSquare, Bug, Lightbulb, Star, Send, CheckCircle } from 'lucide-react'

export default function Feedback() {
    const [selectedCategory, setSelectedCategory] = useState('feature')
    const [ratings, setRatings] = useState({ experience: 0, support: 0, value: 0 })
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitted(true)
        // Here you would typically send data to Supabase
        setTimeout(() => setSubmitted(false), 3000)
    }

    const categories = [
        { id: 'bug', label: 'Report a Bug', icon: Bug, color: 'text-red-500', bg: 'bg-red-50', border: 'border-red-200' },
        { id: 'feature', label: 'Feature Request', icon: Lightbulb, color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-200' },
        { id: 'other', label: 'General Feedback', icon: MessageSquare, color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-200' },
    ]

    const RatingInput = ({ label, field }) => (
        <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
            <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        type="button"
                        onClick={() => setRatings(prev => ({ ...prev, [field]: star }))}
                        className={`p-1 transition-transform hover:scale-110 focus:outline-none ${ratings[field] >= star ? 'text-yellow-400' : 'text-gray-200'}`}
                    >
                        <Star size={24} fill={ratings[field] >= star ? "currentColor" : "none"} />
                    </button>
                ))}
            </div>
        </div>
    )

    if (submitted) {
        return (
            <div className="p-6 max-w-2xl mx-auto bg-gray-50 min-h-screen flex items-center justify-center">
                <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-md w-full border border-green-100">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
                        <CheckCircle size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h2>
                    <p className="text-gray-500">Your feedback helps us improve the library experience for everyone.</p>
                    <button
                        onClick={() => setSubmitted(false)}
                        className="mt-6 text-indigo-600 font-medium hover:text-indigo-800"
                    >
                        Send another response
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="p-6 max-w-4xl mx-auto bg-gray-50 min-h-screen font-sans">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">We value your feedback</h1>
                <p className="text-gray-500 mt-1">Help us make the Library Management System better.</p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">

                {/* Category Selection */}
                <div className="mb-8">
                    <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wider">What is this regarding?</label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {categories.map((cat) => {
                            const Icon = cat.icon
                            const isSelected = selectedCategory === cat.id
                            return (
                                <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() => setSelectedCategory(cat.id)}
                                    className={`flex items-center justify-center p-4 rounded-xl border transition-all duration-200 ${isSelected
                                            ? `${cat.bg} ${cat.border} ring-1 ring-offset-1 ${cat.color.replace('text', 'ring')}`
                                            : 'bg-white border-gray-200 hover:bg-gray-50'
                                        }`}
                                >
                                    <Icon size={20} className={`mr-3 ${isSelected ? cat.color : 'text-gray-400'}`} />
                                    <span className={`font-medium ${isSelected ? 'text-gray-900' : 'text-gray-600'}`}>{cat.label}</span>
                                </button>
                            )
                        })}
                    </div>
                </div>

                {/* Ratings */}
                <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <RatingInput label="Overall Experience" field="experience" />
                    <RatingInput label="Customer Support" field="support" />
                    <RatingInput label="Ease of Use" field="value" />
                </div>

                {/* Text Area */}
                <div className="mb-8">
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Details</label>
                    <textarea
                        required
                        placeholder="Tell us more about your experience..."
                        className="w-full border border-gray-200 rounded-xl p-4 min-h-[150px] focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-gray-50 placeholder-gray-400 resize-none transition-shadow"
                    ></textarea>
                </div>

                {/* Submit */}
                <div className="flex justify-end">
                    <button
                        type="submit"
                        className="flex items-center bg-indigo-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
                    >
                        <Send size={18} className="mr-2" />
                        Submit Feedback
                    </button>
                </div>
            </form>

            <div className="mt-8 text-center text-gray-400 text-xs">
                <p>Your feedback is confidential and will be used solely to improve our services.</p>
            </div>
        </div>
    )
}
