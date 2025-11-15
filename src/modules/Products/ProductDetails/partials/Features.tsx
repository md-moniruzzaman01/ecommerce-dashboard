import { Star } from 'lucide-react';
import { products } from '../../ProductList/config/constants';

interface FeaturesProps {
  id: string;
}

const Features: React.FC<FeaturesProps> = ({ id }) => {
  const product = products.find(product => product.id === parseInt(id || '0'));
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <Star className="w-5 h-5 mr-2 text-indigo-600" />
        Key Features
      </h2>
      <ul className="space-y-3">
        {product?.features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <Star className="w-4 h-4 text-yellow-400 mt-1 mr-3 flex-shrink-0" />
            <span className="text-gray-600">{feature}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Features;
