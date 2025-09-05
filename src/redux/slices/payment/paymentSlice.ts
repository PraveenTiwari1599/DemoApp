import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface PaymentMethod {
  id: string;
  name: string;
  type: 'credit-card' | 'tap' | 'cash' | 'scan-pay';
  icon: string;
}

export interface PaymentDetails {
  method: string;
  amount: number;
  orderId: string;
  transactionId?: string;
  status: 'pending' | 'processing' | 'success' | 'failed' | 'cancelled';
  timestamp?: string;
}

interface PaymentState {
  selectedMethod: string;
  paymentMethods: PaymentMethod[];
  paymentDetails: PaymentDetails | null;
  loading: boolean;
  error: string | null;
  paymentHistory: PaymentDetails[];
}

const initialState: PaymentState = {
  selectedMethod: 'credit-card',
  paymentMethods: [
    {
      id: 'credit-card',
      name: 'Credit Card',
      type: 'credit-card',
      icon: 'card',
    },
    {
      id: 'tap',
      name: 'Tap',
      type: 'tap',
      icon: 'phone-portrait',
    },
    {
      id: 'cash',
      name: 'Cash',
      type: 'cash',
      icon: 'wallet',
    },
    {
      id: 'scan-pay',
      name: 'Scan & Pay',
      type: 'scan-pay',
      icon: 'qr-code',
    },
  ],
  paymentDetails: null,
  loading: false,
  error: null,
  paymentHistory: [],
};

const paymentSlice = createSlice({
  name: 'payment',
  initialState,
  reducers: {
    selectPaymentMethod: (state, action: PayloadAction<string>) => {
      state.selectedMethod = action.payload;
    },

    setPaymentDetails: (state, action: PayloadAction<PaymentDetails>) => {
      state.paymentDetails = action.payload;
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    addToPaymentHistory: (state, action: PayloadAction<PaymentDetails>) => {
      state.paymentHistory.unshift(action.payload);
    },

    clearPaymentDetails: (state) => {
      state.paymentDetails = null;
      state.error = null;
    },

    resetPaymentState: (state) => {
      return initialState;
    },
  },
});

export const {
  selectPaymentMethod,
  setPaymentDetails,
  setLoading,
  setError,
  addToPaymentHistory,
  clearPaymentDetails,
  resetPaymentState,
} = paymentSlice.actions;

export default paymentSlice.reducer;
