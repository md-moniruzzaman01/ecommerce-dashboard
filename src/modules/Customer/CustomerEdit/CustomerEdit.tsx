import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { customers } from '../CustomerList/config/constants';

interface Customer {
  id: number;
  name: string;
  email: string;
  registered: string;
  country: string;
  group: string;
  image: string;
  bill: string;
}

const CustomerEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const existingCustomer: Customer | undefined = customers.find(
    c => c.id === Number(id)
  );

  if (!existingCustomer) {
    navigate('/customers-list');
    return null;
  }

  const [formData, setFormData] = useState({
    name: existingCustomer.name || '',
    email: existingCustomer.email || '',
    registered: existingCustomer.registered || '',
    country: existingCustomer.country || '',
    group: existingCustomer.group || 'Default',
    image: existingCustomer.image || '',
    bill: existingCustomer.bill.replace('$', '') || '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    // For the bill field, strip any '$' if present
    setFormData({
      ...formData,
      [name]: name === 'bill' ? value.replace('$', '') : value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Updated Customer:', formData);

    navigate('/customers-list');
  };

  return (
    <div className="p-6  bg-white dark:bg-secondary shadow-lg rounded-lg m-10">
      <h2 className="text-2xl font-semibold text-primary mb-4">
        Edit Customer
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg dark:border-gray-600 bg-transparent"
            required
          />
        </div>
        {/* Email Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg dark:border-gray-600 bg-transparent"
            required
          />
        </div>
        {/* Registered Date Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Registered Date
          </label>
          <input
            type="date"
            name="registered"
            value={formData.registered}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg dark:border-gray-600 bg-transparent"
          />
        </div>
        {/* Country Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Country
          </label>
          <input
            type="text"
            name="country"
            value={formData.country}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg dark:border-gray-600 bg-transparent"
            required
          />
        </div>
        {/* Group Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Group
          </label>
          <select
            name="group"
            value={formData.group}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg dark:border-gray-600 bg-transparent"
            required
          >
            <option value="Default">Default</option>
            <option value="VIP">VIP</option>
            <option value="Regular">Regular</option>
          </select>
        </div>
        {/* Image URL Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Image URL
          </label>
          <input
            type="text"
            name="image"
            value={formData.image}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg dark:border-gray-600 bg-transparent"
          />
        </div>
        {/* Bill Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            Bill Amount
          </label>
          <input
            type="number"
            name="bill"
            value={formData.bill}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg dark:border-gray-600 bg-transparent"
            required
          />
        </div>
        {/* Action Buttons */}
        <div className="flex justify-between">
          <button
            type="submit"
            className="px-5 py-2 bg-primary text-secondary rounded-lg"
          >
            Save Changes
          </button>
          <button
            type="button"
            onClick={() => navigate('/customers-list')}
            className="px-5 py-2 bg-gray-400 text-white rounded-lg"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default CustomerEdit;
