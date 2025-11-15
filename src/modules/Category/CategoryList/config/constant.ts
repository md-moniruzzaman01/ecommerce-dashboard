export const columns = [
  { key: 'id', label: 'ID' },
  { key: 'category', label: 'Category' },
  { key: 'quantity', label: 'Quantity' },
];

export const categories = [
  {
    id: 1,
    category: 'Gaming PC',
    quantity: 30,
    products: [
      {
        id: 'PC-001',
        name: 'MSI Setup',
        quantity: 10,
      },
      {
        id: 'PC-002',
        name: 'Hp Gaming Station',
        quantity: 20,
      },
    ],
  },
  {
    id: 2,
    category: 'Gadget',
    quantity: 10,
    products: [
      {
        id: 'PC-001',
        name: 'Watch',
        quantity: 5,
      },
      {
        id: 'PC-002',
        name: 'Headphone',
        quantity: 5,
      },
    ],
  },
  {
    id: 3,
    category: 'Monitor',
    quantity: 10,
    products: [
      {
        id: 'PC-001',
        name: 'HP',
        quantity: 5,
      },
      {
        id: 'PC-002',
        name: 'Dell',
        quantity: 5,
      },
    ],
  },
  {
    id: 4,
    category: 'Networking',
    quantity: 10,
    products: [
      {
        id: 'PC-001',
        name: 'Router',
        quantity: 5,
      },
      {
        id: 'PC-002',
        name: 'Headphone',
        quantity: 5,
      },
    ],
  },
  {
    id: 5,
    category: 'Tablet',
    quantity: 10,
  },
  {
    id: 6,
    category: 'Component',
    quantity: 10,
  },
];
