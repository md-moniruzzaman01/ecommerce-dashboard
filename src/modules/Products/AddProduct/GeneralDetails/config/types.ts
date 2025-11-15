export type Option = {
  value: string;
  label: string;
};

export type Field = {
  name: string;
  label: string;
  required: boolean;
  type?: 'text' | 'select' | 'number';
  options?: Option[];
  value?: string;
};
