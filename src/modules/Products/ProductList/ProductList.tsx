import { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import { columns, products } from './config/constants';
import Table from '../../../common/Common Table/CommonTable';
import { SlidersHorizontal } from 'lucide-react';
import FilterProducts from '../FilterProducts/FilterProducts';
import { useNavigate } from 'react-router-dom';

const ProductList = () => {
  const [search, setSearch] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const navigate = useNavigate();
  products.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleClick = () => {
    navigate('/product-list/product-add');
  };
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-primary">Product List</h2>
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
            Add Product
          </button>
          <button
            className="dark:bg-secondary bg-secondary rounded-md dark:text-white px-4"
            onClick={() => setIsFilterOpen(true)}
          >
            <SlidersHorizontal />
          </button>
        </div>
      </div>

      <Table
        columns={columns}
        data={products}
        onDelete={id => console.log('Delete:', id)}
        editLink="/product-list/edit"
        viewLink="/product-list/view"
      />

      <FilterProducts
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
      />
    </div>
  );
};

export default ProductList;
