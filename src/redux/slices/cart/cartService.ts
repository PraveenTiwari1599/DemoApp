import { createAsyncThunk } from '@reduxjs/toolkit';
import { CartItem } from './cartSlice';

export const addItemToCart = createAsyncThunk(
  'cart/addItemToCart',
  async (item: Omit<CartItem, 'quantity'>, { rejectWithValue }) => {
    try {
      await new Promise((resolve: any) => setTimeout(resolve, 500));

      return {
        success: true,
        message: 'Item added to cart successfully',
        item,
      };
    } catch (error) {
      return rejectWithValue('Failed to add item to cart');
    }
  },
);

export const removeItemFromCart = createAsyncThunk(
  'cart/removeItemFromCart',
  async (
    itemId: { id: string; size?: string; color?: string },
    { rejectWithValue },
  ) => {
    try {
      await new Promise((resolve: any) => setTimeout(resolve, 300));

      return {
        success: true,
        message: 'Item removed from cart successfully',
        itemId,
      };
    } catch (error) {
      return rejectWithValue('Failed to remove item from cart');
    }
  },
);

export const updateItemQuantity = createAsyncThunk(
  'cart/updateItemQuantity',
  async (
    payload: { id: string; size?: string; color?: string; quantity: number },
    { rejectWithValue },
  ) => {
    try {
      await new Promise((resolve: any) => setTimeout(resolve, 300));

      return {
        success: true,
        message: 'Item quantity updated successfully',
        payload,
      };
    } catch (error) {
      return rejectWithValue('Failed to update item quantity');
    }
  },
);

export const clearCartItems = createAsyncThunk(
  'cart/clearCartItems',
  async (_, { rejectWithValue }) => {
    try {
      await new Promise((resolve: any) => setTimeout(resolve, 500));

      return {
        success: true,
        message: 'Cart cleared successfully',
      };
    } catch (error) {
      return rejectWithValue('Failed to clear cart');
    }
  },
);
