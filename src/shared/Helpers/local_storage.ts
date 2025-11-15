// export const setToLocalStorage = (key: string, token: string) => {
//   if (!key || typeof window === 'undefined') {
//     return '';
//   }
//   return localStorage.setItem(key, token);
// };

// export const getFromLocalStorage = (key: string) => {
//   if (!key || typeof window === 'undefined') {
//     return '';
//   }
//   return localStorage.getItem(key);
// };

// export const removeFromLocalStorage = (key: string) => {
//   return localStorage.removeItem(key);
// };
export const setToLocalStorage = (key: string, value: string): void => {
  if (!key || typeof window === 'undefined') return;
  localStorage.setItem(key, value);
};

export const getFromLocalStorage = (key: string): string => {
  if (!key || typeof window === 'undefined') return 'light'; // Default theme is 'light'
  return localStorage.getItem(key) ?? 'light'; // Ensure a non-null string is returned
};

export const removeFromLocalStorage = (key: string): void => {
  if (!key || typeof window === 'undefined') return;
  localStorage.removeItem(key);
};
