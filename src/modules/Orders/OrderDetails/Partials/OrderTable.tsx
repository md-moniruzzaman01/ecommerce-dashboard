import { orderData } from '../../OrderList/config/constants';

interface OrderTableProps {
  id: number;
}

const OrderTable: React.FC<OrderTableProps> = ({ id }) => {
  const order = orderData.find(order => order.id === id);
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Ordered Items
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-200">
            <thead>
              <tr className="bg-gray-100 text-gray-700 text-sm">
                <th className="border border-gray-200 px-4 py-2 text-left">
                  Device Name
                </th>
                <th className="border border-gray-200 px-4 py-2 text-center">
                  Quantity
                </th>
                <th className="border border-gray-200 px-4 py-2 text-right">
                  Price
                </th>
              </tr>
            </thead>
            <tbody>
              {order?.items?.map((item, index) => (
                <tr key={index} className="text-gray-900">
                  <td className="border border-gray-200 px-4 py-2">
                    {item.deviceName}
                  </td>
                  <td className="border border-gray-200 px-4 py-2 text-center">
                    {item.quantity}
                  </td>
                  <td className="border border-gray-200 px-4 py-2 text-right">
                    {item.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OrderTable;
