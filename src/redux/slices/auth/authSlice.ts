import { createSlice } from '@reduxjs/toolkit';
import { loginUser } from './authService';
import { navigate } from '../../../navigation/RouterServices';
import ScreenNames from '../../../navigation/ScreenNames';

const initialState = {
  token: '',
  loader: '',
  error: null,
};

const authSlice = createSlice({
  name: 'authSlice',
  initialState,
  reducers: {
    resetState: () => initialState,
    setToken: (state, action) => {
      state.token = action.payload;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loginUser.pending, (state: any) => {
        state.loader = true;
      })
      .addCase(loginUser.fulfilled, (state: any, action: any) => {
        state.loader = false;
        state.data = action.payload;
        navigate(ScreenNames.ProductListScreen);
      })
      .addCase(loginUser.rejected, (state: any, action: any) => {
        state.loader = false;
        state.error = action.error.message;
        navigate(ScreenNames.ProductListScreen);
      });
  },
});

export const { setToken, resetState: resetAuthState } = authSlice.actions;
export default authSlice.reducer;
