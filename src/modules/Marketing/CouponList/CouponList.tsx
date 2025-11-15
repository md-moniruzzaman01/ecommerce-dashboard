import { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import Table from '../../../common/Common Table/CommonTable';
import { columns, coupon } from './config/constants';
import { useNavigate } from 'react-router-dom';

const CouponList = () => {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const filteredCoupons = coupon.filter(item =>
    item.code.toLowerCase().includes(search.toLowerCase())
  );

  const handleClick = () => {
    navigate('/coupons-list/add-coupons');
  };
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-primary">Coupon List</h2>
        <div className="relative">
          <FaSearch className="absolute left-3 top-3 text-gray-400 dark:text-gray-300" />
          <input
            type="text"
            placeholder="Search products..."
            className="pl-10 p-2 border dark:border-gray-600 rounded-full w-96 bg-transparent text-gray-900 bg-white dark:bg-secondary dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none"
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-4">
          <button
            className="px-5 py-2 bg-primary rounded-lg text-secondary"
            onClick={handleClick}
          >
            New Coupon
          </button>
        </div>
      </div>

      <Table
        columns={columns}
        data={filteredCoupons}
        editLink="/coupons-list/edit"
        viewLink="/coupons-list/view"
      />
    </div>
  );
};

export default CouponList;
