import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface WishItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

interface WishState {
  wishItems: WishItem[];
}

const initialState: WishState = {
  wishItems: [],
};

const wishSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    addToWish: (state, action: PayloadAction<WishItem>) => {
      const existingItem = state.wishItems.find(
        item => item.id === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.wishItems.push({ ...action.payload, quantity: 1 });
      }
    },

    updateQuantity: (
      state,
      action: PayloadAction<{ id: number; quantity: number }>
    ) => {
      const item = state.wishItems.find(item => item.id === action.payload.id);
      if (item) {
        item.quantity = action.payload.quantity;
      }
    },
    removeItem: (state, action: PayloadAction<number>) => {
      state.wishItems = state.wishItems.filter(
        item => item.id !== action.payload
      );
    },
  },
});

export const { addToWish, updateQuantity, removeItem } = wishSlice.actions;
export default wishSlice.reducer;
