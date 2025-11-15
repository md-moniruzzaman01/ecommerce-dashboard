import { FaSearch } from 'react-icons/fa';

import Table from '../../../common/Common Table/CommonTable';

import { columns, orderData } from './config/constants';

const OrderList = () => {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-primary">Order List</h2>
        <div className="relative">
          <FaSearch className="absolute left-3 top-3 text-gray-400 dark:text-gray-300" />
          <input
            type="text"
            placeholder="Search products..."
            className="pl-10 p-2 border dark:border-gray-600 rounded-full w-96 bg-transparent text-gray-900 bg-white dark:bg-secondary dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none"
          />
        </div>
      </div>

      <Table
        columns={columns}
        data={orderData}
        onDelete={id => console.log('Delete:', id)}
        editLink="/orders-list/edit"
        viewLink="/orders-list/view"
      />
    </div>
  );
};

export default OrderList;
