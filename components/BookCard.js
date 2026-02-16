import Image from 'next/image';
import { Star } from 'lucide-react';

const BookCard = ({ title, author, rating, reviews, image, price, showPrice, color }) => {
    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className={`relative h-48 w-full ${color || 'bg-gray-200'} flex items-center justify-center`}>
                {/* Placeholder for actual image if not provided */}
                {image ? (
                    <Image src={image} alt={title} layout="fill" objectFit="cover" />
                ) : (
                    <div className="text-gray-400 text-4xl font-serif opacity-50">
                        {title.charAt(0)}
                    </div>
                )}
            </div>
            <div className="p-3">
                <h3 className="text-sm font-semibold text-gray-900 truncate">{title}</h3>
                <p className="text-xs text-gray-500 truncate">{author}</p>

                <div className="flex items-center mt-2">
                    <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} size={12} fill={i < Math.floor(rating) ? "currentColor" : "none"} stroke="currentColor" className={i < Math.floor(rating) ? "" : "text-gray-300"} />
                        ))}
                    </div>
                    {reviews && <span className="text-xs text-gray-400 ml-1">({reviews})</span>}
                </div>

                {showPrice && price && (
                    <div className="mt-2 font-bold text-gray-900">₹{price}</div>
                )}
            </div>
        </div>
    );
};

export default BookCard;
