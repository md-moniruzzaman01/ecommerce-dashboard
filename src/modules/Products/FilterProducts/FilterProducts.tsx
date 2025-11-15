import { X } from 'lucide-react';
import PriceRange from '../Price Range/PriceRange';
import { products } from '../ProductList/config/constants';
import { useState } from 'react';
import FilterCheckBox from '../../../common/FilterCheckbox/FilterCheckBox';
import { availability, brands, category } from './config/constants';

interface FilterProductsProps {
  isOpen: boolean;
  onClose: () => void;
}

const FilterProducts: React.FC<FilterProductsProps> = ({ isOpen, onClose }) => {
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000000]);

  products.filter(
    product => product.price >= priceRange[0] && product.price <= priceRange[1]
  );

  return (
    <div className="">
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-50 transition-opacity  ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      ></div>

      {/* Side Modal */}
      <div
        className={`fixed top-0 right-0 h-full w-96 bg-white shadow-lg transform transition-transform ${
          isOpen ? 'translate-x-0 z-50' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">Filters</h2>
          <button onClick={onClose} className="text-gray-600">
            <X size={24} />
          </button>
        </div>

        {/* Filter Options */}
        <div className="p-4 space-y-4 overflow-y-auto max-h-[calc(100vh-80px)]">
          {/* Price Slider */}
          <div>
            <PriceRange price={priceRange} setPrice={setPriceRange} />
          </div>
          <div>
            <FilterCheckBox
              title={availability.title}
              options={availability.options}
            />
          </div>{' '}
          <div>
            <FilterCheckBox title={brands.title} options={brands.options} />
          </div>{' '}
          <div>
            <FilterCheckBox title={category.title} options={category.options} />
          </div>
          <div className="p-4 flex justify-between border-t">
            <button className="text-gray-600 bg-primary px-4 py-2 rounded">
              Reset
            </button>
            <button className="bg-secondary text-white px-4 py-2 rounded">
              Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterProducts;
