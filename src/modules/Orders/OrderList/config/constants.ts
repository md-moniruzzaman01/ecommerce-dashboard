export const columns = [
  { key: 'orderId', label: 'Order ID' },
  { key: 'orderDate', label: 'Date' },
  { key: 'customerName', label: 'Customer Name' },
  { key: 'isPaid', label: 'Paid Status' },
  { key: 'status', label: 'Status' },
  { key: 'itemsCount', label: 'Items Count' },
  { key: 'totalAmount', label: 'Total Amount' },
];

interface Item {
  deviceName: string;
  quantity: number;
  price: string;
}

interface Order {
  id: number;
  orderId: string;
  orderDate: string;
  customerName: string;
  isPaid: string; // You can change it to a boolean type if needed
  status: string;
  itemsCount: number;
  items?: Item[]; // Make this optional
  totalAmount: string;
}

export const orderData: Order[] = [
  {
    id: 1,
    orderId: '#2091',
    orderDate: 'May 15, 2021',
    customerName: 'Helena Garcia',
    isPaid: 'No',
    status: 'Pending',
    itemsCount: 7,
    items: [
      { deviceName: 'Laptop', quantity: 3, price: '$50' },
      { deviceName: 'Mouse', quantity: 4, price: '$10' },
    ],
    totalAmount: '$5,023.00',
  },
  {
    id: 2,
    orderId: '#1937',
    orderDate: 'February 23, 2021',
    customerName: 'Helena Garcia',
    isPaid: 'No',
    status: 'Shipped',
    itemsCount: 1,
    items: [
      { deviceName: 'Laptop', quantity: 1, price: '$50' },
      { deviceName: 'Mouse', quantity: 1, price: '$10' },
    ],
    totalAmount: '$703.00',
  },
  {
    id: 3,
    orderId: '#1724',
    orderDate: 'December 10, 2020',
    customerName: 'Ryan Ford',
    isPaid: 'Partial',
    status: 'Shipped',
    itemsCount: 2,
    items: [], // This is now optional
    totalAmount: '$1,200.00',
  },
  {
    id: 4,
    orderId: '#1603',
    orderDate: 'August 27, 2020',
    customerName: 'Helena Garcia',
    isPaid: 'Yes',
    status: 'Canceled',
    itemsCount: 12,
    items: [
      { deviceName: 'Laptop', quantity: 1, price: '$50' },
      { deviceName: 'Mouse', quantity: 1, price: '$10' },
    ],
    totalAmount: '$3,701.00',
  },
  {
    id: 5,
    orderId: '#1544',
    orderDate: 'June 15, 2020',
    customerName: 'Olivia Smith',
    isPaid: 'Yes',
    status: 'Shipped',
    itemsCount: 1,
    items: [
      { deviceName: 'Laptop', quantity: 1, price: '$50' },
      { deviceName: 'Mouse', quantity: 1, price: '$10' },
    ],
    totalAmount: '$127.00',
  },
  {
    id: 6,
    orderId: '#1501',
    orderDate: 'May 29, 2020',
    customerName: 'Kevin Smith',
    isPaid: 'Yes',
    status: 'Shipped',
    itemsCount: 2,
    items: [], // This is now optional
    totalAmount: '$2,299.00',
  },
  {
    id: 7,
    orderId: '#1429',
    orderDate: 'May 2, 2020',
    customerName: 'Charlotte Jones',
    isPaid: 'Partial',
    status: 'Shipped',
    itemsCount: 1,
    items: [], // This is now optional
    totalAmount: '$794.00',
  },
  {
    id: 8,
    orderId: '#1373',
    orderDate: 'March 9, 2020',
    customerName: 'Jacob Lee',
    isPaid: 'Yes',
    status: 'Pending',
    itemsCount: 28,
    items: [{ deviceName: 'Laptop', quantity: 1, price: '$4,302' }],
    totalAmount: '$27,899.00',
  },
  {
    id: 9,
    orderId: '#1288',
    orderDate: 'February 12, 2020',
    customerName: 'Isabel Williams',
    isPaid: 'Yes',
    status: 'Shipped',
    itemsCount: 4,
    items: [{ deviceName: 'Laptop', quantity: 1, price: '$4,302' }],
    totalAmount: '$4,302.00',
  },
];
