export type IQuestion = {
  id: number;
  customerName: string;
  question: string;
  product: string;
  date: string;
  status: QuestionStatus;
  replies: Reply[];
};
export type Reply = {
  id: number;
  author: string;
  text: string;
  date: string;
};

export type QuestionStatus = 'pending' | 'answered' | 'in-progress' | 'resolved';