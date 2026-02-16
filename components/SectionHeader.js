import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const SectionHeader = ({ title, linkText = "See more", linkHref = "#" }) => {
    return (
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-gray-800">{title}</h2>
            <Link href={linkHref} className="text-xs text-gray-500 flex items-center hover:text-indigo-600 transition-colors">
                {linkText} <ArrowRight size={12} className="ml-1" />
            </Link>
        </div>
    );
};

export default SectionHeader;
