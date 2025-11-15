import {
  Package2,
  Calendar,
  CheckCircle2,
  XCircle,
  User,
  Box,
  DollarSign,
  Edit2,
  Trash2,
  ArrowLeft,
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { orderData } from '../OrderList/config/constants';
import Button from '../../../common/Button';
import Timeline from './Partials/Timeline';
import ShippingInfo from './Partials/ShippingInfo';
import OrderTable from './Partials/OrderTable';

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const order = orderData.find(order => order.id === Number(id));

  const handleClick = () => navigate(`/orders-list/edit/${id}`);

  if (!order) {
    return <div>Order not found.</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <button
            className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            <span>Back to Orders</span>
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <Package2 className="w-8 h-8 text-blue-600 mr-3" />
            <h1 className="text-2xl font-semibold text-gray-900">
              Order Details
            </h1>
          </div>
          <div className="flex space-x-3">
            <Button className="flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
              <Edit2 className="w-4 h-4 mr-2" onClick={handleClick} />
              Edit Order
            </Button>
            <Button className="flex items-center px-4 py-2 text-sm font-medium text-red-600 bg-white border border-red-200 rounded-lg hover:bg-red-50">
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Order Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <p className="text-sm text-gray-500">Order ID</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {order.orderId}
                    </p>
                  </div>
                  <div
                    className={`flex items-center px-3 py-1 rounded-full ${
                      order.isPaid === 'Yes'
                        ? 'bg-green-50 text-green-700'
                        : 'bg-red-50 text-red-700'
                    }`}
                  >
                    {order.isPaid === 'Yes' ? (
                      <CheckCircle2 className="w-4 h-4 mr-1.5" />
                    ) : (
                      <XCircle className="w-4 h-4 mr-1.5" />
                    )}
                    {order.isPaid === 'Yes' ? 'Paid' : 'No'}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="flex items-center text-gray-500 mb-1">
                      <Calendar className="w-4 h-4 mr-2" />
                      Order Date
                    </div>
                    <p className="text-gray-900">{order.orderDate}</p>
                  </div>
                  <div>
                    <div className="flex items-center text-gray-500 mb-1">
                      <User className="w-4 h-4 mr-2" />
                      Customer
                    </div>
                    <p className="text-gray-900">{order.customerName}</p>
                  </div>
                  <div>
                    <div className="flex items-center text-gray-500 mb-1">
                      <Box className="w-4 h-4 mr-2" />
                      Items
                    </div>
                    <p className="text-gray-900">{order.itemsCount} items</p>
                  </div>
                  <div>
                    <div className="flex items-center text-gray-500 mb-1">
                      <DollarSign className="w-4 h-4 mr-2" />
                      Total Amount
                    </div>
                    <p className="text-gray-900 font-semibold">
                      {order.totalAmount}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <OrderTable id={order.id} />
            <ShippingInfo id={order.id} />
          </div>
          <Timeline />
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
