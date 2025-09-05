import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import authSliceReducer, { resetAuthState } from './slices/auth/authSlice';
import cartSliceReducer, { resetCartState } from './slices/cart/cartSlice';
import paymentSliceReducer, { resetPaymentState } from './slices/payment/paymentSlice';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
};

const rootReducer = combineReducers({
  authReducer: authSliceReducer,
  cartReducer: cartSliceReducer,
  paymentReducer: paymentSliceReducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
});

const persistor = persistStore(store);
export { store, persistor };
export const resetAllStates = () => (dispatch: any) => {
  dispatch(resetAuthState());
  dispatch(resetCartState());
  dispatch(resetPaymentState());
};
