import InputField from '../../../common/Input With Value';
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { orderData } from '../OrderList/config/constants';

const OrderEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState({
    orderDate: '',
    customerName: '',
    isPaid: '',
    status: '',
    itemsCount: 0,
    totalAmount: '',
  });

  useEffect(() => {
    const selectedOrder = orderData.find(order => order.id === parseInt(id!));
    if (selectedOrder) {
      setOrder({
        orderDate: selectedOrder.orderDate || '',
        customerName: selectedOrder.customerName || '',
        isPaid: selectedOrder.isPaid || '',
        status: selectedOrder.status || '',
        itemsCount: selectedOrder.itemsCount || 0,
        totalAmount: selectedOrder.totalAmount || '',
      });
    }
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setOrder(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log('Updated Order:', order);

    navigate('/category-list');
  };

  return (
    <div className="p-6 bg-white shadow-md rounded-lg m-10">
      <h2 className="text-2xl font-semibold mb-4 text-primary">Edit Order</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* <InputField
          label="Quantity"
          name="quantity"
          value={order.quantity}
          onChange={handleChange}
          type="number"
          required
        /> */}
        <InputField
          label="Order Date"
          name="orderDate"
          value={order.orderDate}
          onChange={handleChange}
          required
        />
        <InputField
          label="Customer Name"
          name="customerName"
          value={order.customerName}
          onChange={handleChange}
          required
        />
        <InputField
          label="Paid Status"
          name="isPaid"
          value={order.isPaid}
          onChange={handleChange}
          required
        />
        <InputField
          label="Order Status"
          name="status"
          value={order.status}
          onChange={handleChange}
          required
        />
        <InputField
          label="Items Count"
          name="itemsCount"
          value={order.itemsCount}
          onChange={handleChange}
          type="number"
          required
        />
        <InputField
          label="Total Amount"
          name="totalAmount"
          value={order.totalAmount}
          onChange={handleChange}
          required
        />
        <button
          type="submit"
          className="px-4 py-2 bg-primary text-white rounded mt-4"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default OrderEdit;
