export const columns = [
  { key: 'id', label: 'ID' },
  {
    key: 'product',
    label: 'Product',
    render: (row: any) => (
      <div className="flex items-center space-x-2">
        <img
          src={row.image}
          alt={row.name}
          className="w-10 h-10 object-cover rounded"
        />
        <span className="text-gray-800 font-semibold">{row.name}</span>
      </div>
    ),
  },
  { key: 'brand', label: 'Brand' },
  { key: 'category', label: 'Category' },
];
