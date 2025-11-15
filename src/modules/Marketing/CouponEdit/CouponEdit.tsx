import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { coupon } from '../CouponList/config/constants';

interface Coupon {
  id: number;
  code: string;
  type: string;
  discount: string;
  status: string;
  start_date: string;
  end_date: string;
}

const CouponEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const existingCoupon: Coupon | undefined = coupon.find(
    c => c.id === Number(id)
  );

  if (!existingCoupon) {
    navigate('/coupons-list');
    return null;
  }

  const [formData, setFormData] = useState({
    code: existingCoupon?.code || '',
    type: existingCoupon?.type || 'Percentage',
    discount: existingCoupon?.discount || '',
    status: existingCoupon?.status || 'Active',
    start_date: existingCoupon?.start_date || '',
    end_date: existingCoupon?.end_date || '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'discount' ? value.replace('%', '') : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Updated Coupon:', formData);
    navigate('/coupons-list');
  };

  return (
    <div className="p-6 m-10 bg-white dark:bg-secondary shadow-lg rounded-lg">
      <h2 className="text-2xl font-semibold text-primary mb-4">Edit Coupon</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Coupon Code
          </label>
          <input
            type="text"
            name="code"
            value={formData.code}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg dark:border-gray-600 bg-transparent"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Type
          </label>
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg dark:border-gray-600 bg-transparent"
            required
          >
            <option value="Percentage">Percentage</option>
            <option value="Fixed">Fixed</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Discount
          </label>
          <input
            type="number"
            name="discount"
            value={formData.discount.replace('%', '')}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg dark:border-gray-600 bg-transparent"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Status
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg dark:border-gray-600 bg-transparent"
            required
          >
            <option value="Active">Active</option>
            <option value="Expired">Expired</option>
            <option value="Finished">Finished</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Start Date
          </label>
          <input
            type="date"
            name="start_date"
            value={formData.start_date}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg dark:border-gray-600 bg-transparent"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            End Date
          </label>
          <input
            type="date"
            name="end_date"
            value={formData.end_date}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg dark:border-gray-600 bg-transparent"
            required
          />
        </div>
        <div className="flex justify-between">
          <button
            type="submit"
            className="px-5 py-2 bg-primary text-secondary rounded-lg"
          >
            Save Changes
          </button>
          <button
            type="button"
            onClick={() => navigate('/coupons-list')}
            className="px-5 py-2 bg-gray-400 text-white rounded-lg"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CouponEdit;
