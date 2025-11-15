import pc1 from '../../../../assets/Desktop/pc1.jpg';
import pc2 from '../../../../assets/Desktop/pc2.jpg';
import drone1 from '../../../../assets/drone/drone1.webp';
import drone2 from '../../../../assets/drone/drone2.webp';
import monitor1 from '../../../../assets/monitor/monitor 1.webp';
import monitor2 from '../../../../assets/monitor/monitor2.webp';
import watch2 from '../../../../assets/Watch/watch.2jpg.webp';
import router1 from '../../../../assets/Router/router1.webp';
import router2 from '../../../../assets/Router/router2.webp';
import tablet1 from '../../../../assets/Tablet/tablet1.webp';
import tablet2 from '../../../../assets/Tablet/tablet2.webp';
import earbud2 from '../../../../assets/earbuds/earbud2.jpg';
import earbud3 from '../../../../assets/earbuds/earbud3.jpg';
import graphic1 from '../../../../assets/Graphics Card/graphicCard1.jpg';
import graphic2 from '../../../../assets/Graphics Card/graphicCard2.jpg';

export const columns = [
  { key: 'id', label: 'ID' },
  { key: 'image', label: 'Image' },
  { key: 'name', label: 'Name' },
  { key: 'brand', label: 'Brand' },
  { key: 'status', label: 'Status' },
  { key: 'category', label: 'Category' },
  { key: 'price', label: 'Price' },
];

export const products = [
  {
    id: 1,
    productCode: 'pc-001',
    name: 'Full Desktop Setup Intel 12th Gen Core i5-12400 Alder Lake',
    brand: 'MSI',
    status: 'In Stock',
    category: 'Gaming PC',
    image: pc1,
    hoverImage: pc2,
    rating: 4,
    price: 420999,
    regularPrice: 460876,
    features: [
      'Processor: Intel 12th Gen Core i5-12400 Alder Lake',
      'Motherboard: MSI PRO H610M-S DDR4 m-ATX',
      'RAM: Team T-Force VULCAN Z Red 8GB DDR4 3200MHz',
    ],
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.',
  },
  {
    id: 2,
    productCode: 'pc-002',
    name: 'DJ1 Dual Battery Folding Camera Toy Drone',
    brand: 'DJ1',
    status: 'In Stock',
    category: 'Gadget',
    image: drone2,
    hoverImage: drone1,
    rating: 5,
    price: 5900,
    regularPrice: 460876,
    features: [
      'Battery: Dual battery design',
      'Type: Folding camera toy drone',
      'Control: Easy-to-control flight system',
    ],
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.',
  },
  {
    id: 3,
    productCode: 'pc-003',
    name: 'MSI G274F 27" 180Hz IPS FHD Gaming Monitor',
    category: 'Monitor',
    brand: 'MSI',
    status: 'In Stock',
    image: monitor1,
    hoverImage: monitor2,
    rating: 4,
    price: 25800,
    oldPrice: 26900,
    regularPrice: 60876,
    features: [
      'Display: 27" FHD 180Hz IPS',
      'Response Time: 1ms',
      'Technology: NVIDIA G-Sync support',
    ],
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.',
  },
  {
    id: 4,
    productCode: 'pc-004',
    name: 'COLMI P76 Smart Watch',
    brand: 'Apple',
    category: 'Gadget',
    status: 'Out Of Stock',
    image: watch2,
    hoverImage: watch2,
    rating: 4,
    price: 1790,
    oldPrice: 2199,
    regularPrice: 4676,
    features: [
      'Health: Heart rate monitoring',
      'Tracking: Sleep tracking',
      'Modes: Multi-sport modes',
    ],
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.',
  },
  {
    id: 5,
    productCode: 'pc-005',
    name: 'TP-Link XC220-G3 AC1200 Wireless XPON Router',
    brand: 'Tp-Link',
    status: 'In Stock',
    category: 'Networking',
    image: router1,
    hoverImage: router2,
    rating: 5,
    price: 3500,
    regularPrice: 4676,
    features: [
      'Speed: AC1200 dual-band wireless',
      'Technology: Supports XPON',
      'Setup: Easy setup and management',
    ],
  },
  {
    id: 6,
    productCode: 'pc-006',
    name: 'Apple iPad Air 11-inch (MUWK3LL/A, MUWK3ZP/A)',
    brand: 'Apple',
    status: 'Out of Stock',
    category: 'Tablet',
    image: tablet1,
    hoverImage: tablet2,
    rating: 5,
    price: 92500,
    oldPrice: 97900,
    regularPrice: 103876,
    features: [
      'Display: 11-inch Liquid Retina',
      'Processor: A14 Bionic chip',
      'Security: Touch ID for authentication',
    ],
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.',
  },
  {
    id: 7,
    productCode: 'pc-007',
    name: 'Black Shark Lucifer T7 TWS Earbuds',
    brand: 'Black Shark',
    status: 'In Stock',
    category: 'Gadget',
    image: earbud2,
    hoverImage: earbud3,
    rating: 5,
    price: 1999,
    oldPrice: 2800,
    regularPrice: 46876,
    features: [
      'Connectivity: Bluetooth 5.2',
      'Feature: Active noise cancellation',
      'Design: In-ear for comfort',
    ],
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.',
  },
  {
    id: 8,
    productCode: 'pc-008',
    name: 'Colorful GeForce GT1030 V3 2GB Graphics Card',
    brand: 'Colorful',
    status: 'In Stock',
    category: 'Component',
    image: graphic1,
    hoverImage: graphic2,
    rating: 5,
    price: 1999,
    oldPrice: 2800,
    regularPrice: 356876,
    features: [
      'Memory: 2GB GDDR5',
      'Design: Low-profile',
      'Support: 4K video output',
    ],
    description:
      'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.',
  },
];
