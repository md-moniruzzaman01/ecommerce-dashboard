import { Package, Shield, Truck } from 'lucide-react';

const ShippingWarrenty = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <Package className="w-5 h-5 mr-2 text-indigo-600" />
        Shipping & Warranty
      </h2>
      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <Truck className="w-5 h-5 text-indigo-600" />
          <div>
            <h3 className="font-medium text-gray-900">Free Shipping</h3>
            <p className="text-sm text-gray-500">On orders over $100</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Shield className="w-5 h-5 text-indigo-600" />
          <div>
            <h3 className="font-medium text-gray-900">2 Year Warranty</h3>
            <p className="text-sm text-gray-500">Full coverage</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingWarrenty;
