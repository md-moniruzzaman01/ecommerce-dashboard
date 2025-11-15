import { IQuestion } from "./types";

export const question: IQuestion[] = [
  {
    id: 1,
    customerName: 'John Doe',
    question:
      "What is the return policy for this product? I received it last week but it doesn't quite meet my needs.",
    product: 'Wireless Earbuds Pro',
    date: '2025-03-25',
    status: 'pending', // Matches the expected literal type
    replies: [],
  },
  {
    id: 2,
    customerName: 'Sarah Wilson',
    question: 'Does this come with international warranty coverage?',
    product: 'Smart Watch X2',
    date: '2025-03-24',
    status: 'answered', // Matches the expected literal type
    replies: [],
  },
  {
    id: 3,
    customerName: 'John Doe',
    question: 'What is the warranty period?',
    product: 'Laptop',
    date: '2023-10-01',
    status: 'pending', // Matches the expected literal type
    replies: [],
  },
];

export const review = [
  {
    id: 1,
    customerName: 'Jane Smith',
    review:
      'Absolutely love this product! The battery life is exceptional and the sound quality is crystal clear.',
    product: 'Wireless Earbuds Pro',
    rating: 5,
    date: '2025-03-24',
    helpful: 12,
    replies: [],
  },
  {
    id: 2,
    customerName: 'Mike Johnson',
    review: 'Good build quality but the app could use some improvements.',
    product: 'Smart Watch X2',
    rating: 4,
    date: '2025-03-23',
    helpful: 8,
    replies: [],
  },
  {
    id: 3,
    customerName: 'Emily Davis',
    review: 'Perfect for my daily coffee needs. Easy to clean and maintain.',
    product: 'Coffee Maker Deluxe',
    rating: 5,
    date: '2025-03-22',
    helpful: 15,
    replies: [],
  },
];
export const complaint = [
  {
    id: 1,
    customerName: 'Michael Lee',
    complaint:
      'Received a damaged product. The packaging was dented and the screen has scratches.',
    product: 'Smart Watch X2',
    date: '2025-03-23',
    priority: 'high',
    status: 'in-progress',
    replies: [
      {
        id: 1,
        author: 'Support Team',
        text: 'We apologize for the inconvenience. A replacement unit has been shipped.',
        date: '2025-03-23',
      },
    ],
  },
  {
    id: 2,
    customerName: 'Lisa Anderson',
    complaint: 'Product stopped working after 2 weeks of use.',
    product: 'Wireless Earbuds Pro',
    date: '2025-03-22',
    priority: 'medium',
    status: 'pending',
    replies: [],
  },
  {
    id: 3,
    customerName: 'Tom Wilson',
    complaint: 'Missing parts in the package.',
    product: 'Coffee Maker Deluxe',
    date: '2025-03-21',
    priority: 'low',
    status: 'resolved',
    replies: [],
  },
];
