import { createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { ApiUrl } from '../../../helpers/ApiUrl';
import { Alert } from 'react-native';
import { AppToast } from '../../../helpers/CommonResource';

export const loginUser = createAsyncThunk(
  'authSlice/loginUser',
  async (loginData: any, { rejectWithValue }) => {
    try {
      const response = await axios.post(ApiUrl.login, loginData, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      return response.data;
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.error || 'Something went wrong';
      console.error('API error:', errorMessage);
      AppToast(errorMessage);
      return rejectWithValue(errorMessage);
    }
  },
);
