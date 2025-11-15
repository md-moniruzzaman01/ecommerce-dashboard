import { useNavigate, useParams } from 'react-router-dom';
import { products } from '../ProductList/config/constants';
import {
  ArrowLeft,
  DollarSign,
  Clock,
  Tag,
  Box,
  Clipboard,
  AlertCircle,
} from 'lucide-react';
import Comments from './partials/Comments';
import AnalyticsCard from './partials/AnalyticsCard';
import Features from './partials/Features'; // Adjust the path if necessary
import ShippingWarrenty from './partials/ShippingWarrenty';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const handleClick = () => navigate(`/product-list/edit/${id}`);

  const product = products.find(product => product.id === parseInt(id || '0'));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800">
            Product Not Found
          </h2>
          <p className="mt-2 text-gray-600">
            The product you're looking for doesn't exist.
          </p>
          <button
            onClick={() => window.history.back()}
            className="mt-4 inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Products
            </button>
            <div className="flex items-center space-x-4">
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  product.status === 'In Stock'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-yellow-100 text-yellow-800'
                }`}
              >
                {product.status}
              </span>
              <button
                className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
                onClick={handleClick}
              >
                Edit Product
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Product Overview Card */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                      {product.name}
                    </h1>
                    <p className="text-gray-600">{product.brand}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-gray-900">
                      ${product.price}
                    </div>
                    {product.regularPrice > product.price && (
                      <div className="text-sm text-gray-500 line-through">
                        ${product.regularPrice}
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Tag className="w-5 h-5 text-indigo-600" />
                      <span className="text-gray-700">{product.category}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Box className="w-5 h-5 text-indigo-600" />
                      <span className="text-gray-700">{product.status}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-5 h-5 text-indigo-600" />
                      <span className="text-gray-700">Margin: 35%</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-5 h-5 text-indigo-600" />
                      <span className="text-gray-700">
                        Last Updated: 2 days ago
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Analytics Card */}
            <AnalyticsCard />

            {/* Description Card */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Clipboard className="w-5 h-5 mr-2 text-indigo-600" />
                Product Description
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {product.description}
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-sm p-6">
              <Comments />
            </div>
          </div>

          <div className="space-y-8">
            <Features id={product.id.toString()} />

            <ShippingWarrenty />

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Inventory Status
              </h2>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Stock Level</span>
                    <span className="font-medium text-gray-900">75 units</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: '75%' }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Reorder Point</span>
                    <span className="font-medium text-gray-900">25 units</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-red-500 h-2 rounded-full"
                      style={{ width: '25%' }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
