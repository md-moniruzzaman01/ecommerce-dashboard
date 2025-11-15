import { ShoppingCart, Users, DollarSign, Package } from 'lucide-react';
import StatCard from './partials/StatCard';

import Table from '../../common/Common Table/CommonTable';
import { columns, orderData } from '../Orders/OrderList/config/constants';
import { products } from '../Products/ProductList/config/constants';

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Revenue"
            value="$54,239"
            icon={<DollarSign className="h-6 w-6 text-blue-600" />}
            chartData={[35, 45, 30, 65, 45, 55, 40]}
          />
          <StatCard
            title="Orders"
            value="1,429"
            icon={<ShoppingCart className="h-6 w-6 text-indigo-600" />}
            chartData={[45, 30, 55, 40, 50, 45, 35]}
          />
          <StatCard
            title="Customers"
            value="3,842"
            icon={<Users className="h-6 w-6 text-violet-600" />}
            chartData={[30, 40, 35, 50, 35, 45, 40]}
          />
          <StatCard
            title="Products"
            value="892"
            icon={<Package className="h-6 w-6 text-fuchsia-600" />}
            chartData={[45, 35, 40, 30, 35, 25, 30]}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-8">
              Recent Orders
            </h2>
            <div className="overflow-x-auto">
              <Table columns={columns} data={orderData} />
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-8">
              Top Products
            </h2>
            {products.length === 0 ? (
              <p className="text-gray-500">No products available</p>
            ) : (
              products.map(product => (
                <div key={product.id} className="flex items-center gap-4 mb-6">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      {product.name}
                    </h3>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">
                      ${product.price}
                    </div>
                    <div className="mt-2 text-sm font-medium text-blue-500">
                      {product.status}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
