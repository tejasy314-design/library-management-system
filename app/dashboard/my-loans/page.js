'use client'
import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function MyLoansPage() {
    const [loans, setLoans] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchLoans = async () => {
        // Rely on initial state or manual set for loading
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return

        // Fetch loans with book details
        const { data, error } = await supabase
            .from('loans')
            .select('*, books(*)')
            .eq('user_id', user.id)
            .is('return_date', null) // Only active loans

        if (!error) setLoans(data || [])
        setLoading(false)
    }

    useEffect(() => {
        fetchLoans()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    const handleReturn = async (loanId, bookId) => {
        // 1. Update loan with return date
        const { error: loanError } = await supabase
            .from('loans')
            .update({ return_date: new Date().toISOString() })
            .eq('id', loanId)

        if (loanError) {
            alert('Error returning book: ' + loanError.message)
            return
        }

        // 2. Mark book as available
        await supabase.from('books').update({ available: true }).eq('id', bookId)

        setLoading(true)
        fetchLoans()
        alert('Book returned successfully!')
    }

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">My Current Loans</h2>

            {loading ? (
                <p>Loading loans...</p>
            ) : (
                <div className="bg-white shadow overflow-hidden sm:rounded-md">
                    <ul className="divide-y divide-gray-200">
                        {loans.length === 0 ? (
                            <li className="px-6 py-4 text-gray-500">You have no active loans.</li>
                        ) : (
                            loans.map((loan) => (
                                <li key={loan.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50">
                                    <div>
                                        <h3 className="text-lg font-medium text-indigo-600">{loan.books.title}</h3>
                                        <p className="text-sm text-gray-500">Borrowed on: {new Date(loan.loan_date).toLocaleDateString()}</p>
                                    </div>
                                    <button
                                        onClick={() => handleReturn(loan.id, loan.books.id)}
                                        className="ml-4 px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                                    >
                                        Return Book
                                    </button>
                                </li>
                            ))
                        )}
                    </ul>
                </div>
            )}
        </div>
    )
}
