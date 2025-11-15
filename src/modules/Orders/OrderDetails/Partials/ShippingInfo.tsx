import { Truck } from 'lucide-react';
import { orderData } from '../../OrderList/config/constants';

const ShippingInfo = ({ id }: { id: number }) => {
  const order = orderData.find(order => order.id === id);
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Shipping Information
        </h3>
        <div className="space-y-4">
          <div>
            <div className="flex items-center text-gray-500 mb-1">
              <Truck className="w-4 h-4 mr-2" />
              Delivery Status
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div>
              <p className="text-gray-900">{order?.status}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingInfo;
