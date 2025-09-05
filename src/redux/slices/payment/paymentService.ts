import { createAsyncThunk } from '@reduxjs/toolkit';
import { PaymentDetails, PaymentMethod } from './paymentSlice';

export const processPayment = createAsyncThunk(
  'payment/processPayment',
  async (paymentData: {
    method: string;
    amount: number;
    orderId: string;
  }, { rejectWithValue }) => {
    try {
      await new Promise((resolve:any) => setTimeout(resolve, 2000));
      const isSuccess = Math.random() > 0.1;
      if (isSuccess) {
        const transactionId = `TXN_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        const paymentDetails: PaymentDetails = {
          method: paymentData.method,
          amount: paymentData.amount,
          orderId: paymentData.orderId,
          transactionId,
          status: 'success',
          timestamp: new Date().toISOString(),
        };
        
        return {
          success: true,
          message: 'Payment processed successfully',
          paymentDetails,
        };
      } else {
        return rejectWithValue('Payment failed. Please try again.');
      }
    } catch (error) {
      return rejectWithValue('Payment processing error. Please try again.');
    }
  }
);

