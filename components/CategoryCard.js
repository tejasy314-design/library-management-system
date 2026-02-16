import { Book, Telescope, FlaskConical, Theater } from 'lucide-react';

const icons = {
    'Book': Book,
    'Telescope': Telescope,
    'Flask': FlaskConical,
    'Theater': Theater,
};

const CategoryCard = ({ name, iconName, count }) => {
    const Icon = icons[iconName] || Book;

    return (
        <div className="flex items-center p-3 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer">
            <div className="p-2 bg-indigo-50 rounded-lg mr-3">
                <Icon size={20} className="text-indigo-600" />
            </div>
            <div>
                <h4 className="text-sm font-semibold text-gray-900">{name}</h4>
                {count && <p className="text-xs text-gray-500">{count} books</p>}
            </div>
        </div>
    );
};

export default CategoryCard;
