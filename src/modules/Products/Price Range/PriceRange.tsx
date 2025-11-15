import ReactSlider from 'react-slider';

interface PriceRangeProps {
  price: [number, number];
  setPrice: (value: [number, number]) => void;
}

const PriceRange: React.FC<PriceRangeProps> = ({ price, setPrice }) => {
  return (
    <div className="p-4 border rounded-xl shadow-sm bg-white">
      <h3 className="text-lg font-semibold mb-4 text-gray-700 border-b py-3">
        Price Range
      </h3>

      {/* Price Range Slider */}
      <ReactSlider
        className="w-full h-2 bg-gray-200 rounded-full relative mt-10"
        thumbClassName="w-6 h-6 bg-primary rounded-full cursor-pointer border-2 border-white shadow-md -top-2"
        trackClassName="h-2 bg-secondary rounded-full"
        min={0}
        max={327899}
        value={price}
        onChange={setPrice}
        pearling
        minDistance={1000}
      />

      {/* Price Inputs */}
      <div className="flex justify-between items-center mt-4">
        <div className="flex items-center space-x-2">
          <span className="text-gray-600 text-sm">Min:</span>
          <input
            type="number"
            className="w-24 px-3 py-2 border rounded-lg text-center text-gray-700 focus:ring-2 focus:ring-primary focus:outline-none"
            value={price[0]}
            onChange={e => setPrice([Number(e.target.value), price[1]])}
          />
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-gray-600 text-sm">Max:</span>
          <input
            type="number"
            className="w-24 px-3 py-2 border rounded-lg text-center text-gray-700 focus:ring-2 focus:ring-primary focus:outline-none"
            value={price[1]}
            onChange={e => setPrice([price[0], Number(e.target.value)])}
          />
        </div>
      </div>
    </div>
  );
};

export default PriceRange;
