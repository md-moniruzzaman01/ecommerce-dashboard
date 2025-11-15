import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Package, Boxes } from 'lucide-react';
import { categories } from '../CategoryList/config/constant';
import Table from '../../../common/Common Table/CommonTable';

const CategoryDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const category = categories.find(cat => cat.id === parseInt(id || '0'));

  if (!category) {
    return <div className="text-center text-red-500">Category not found!</div>;
  }

  const columns = [
    {
      key: 'id',
      label: 'Product ID',
      render: (value: any) => `#${value.toString().padStart(4, '0')}`,
    },
    { key: 'name', label: 'Product Name' },
    { key: 'quantity', label: 'Quantity' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="flex items-center mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            <span className="text-sm font-medium">Back to Categories</span>
          </button>
        </div>

        {/* Category Header */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {category.category}
              </h1>
              <div className="flex items-center text-gray-600">
                <Boxes className="w-5 h-5 mr-2" />
                <span className="font-medium">
                  Total Items: {category.quantity}
                </span>
              </div>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <Package className="w-8 h-8 text-blue-500" />
            </div>
          </div>
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">Products</h2>
          </div>
          {category.products && category.products.length > 0 ? (
            <Table columns={columns} data={category.products} />
          ) : (
            <div className="text-center py-12">
              <Package className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">
                No products
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                No products are available in this category.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryDetails;
