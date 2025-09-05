import React, { useState, useEffect } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import AmountDisplay from '../../Components/AmountDisplay';
import PaymentMethodsGrid from '../../Components/PaymentMethodsGrid';
import PayButton from '../../Components/PayButton';
import Colors from '../../assets/theme/Colors';
import { heightPercent } from '../../helpers/Responsive';
import { selectPaymentMethod, setLoading, setError, addToPaymentHistory } from '../../redux/slices/payment/paymentSlice';
import { processPayment } from '../../redux/slices/payment/paymentService';
import { clearCart } from '../../redux/slices/cart/cartSlice';
import { goBack, navigate } from '../../navigation/RouterServices';
import BackHeader from '../../Components/BackHeader';
import OrderInfo from '../../Components/OrderInfo';
import { Screen } from 'react-native-screens';
import ScreenNames from '../../navigation/ScreenNames';
import { styles } from './styles';

const PaymentScreen = () => {
  const dispatch:any = useDispatch();
  const selectedMethod = useSelector((state: any) => state.paymentReducer.selectedMethod);
  const paymentMethods = useSelector((state: any) => state.paymentReducer.paymentMethods);
  const loading = useSelector((state: any) => state.paymentReducer.loading);
  const error = useSelector((state: any) => state.paymentReducer.error);
  const totalAmount = useSelector((state: any) => state.cartReducer.totalAmount);

  useEffect(() => {
    if (error) {
      Alert.alert('Payment Error', error, [
        { text: 'OK', onPress: () => dispatch(setError(null)) }
      ]);
    }
  }, [error, dispatch]);

  const handleBackPress = () => {
goBack();
  };

  const handleMethodSelect = (methodId: string) => {
    dispatch(selectPaymentMethod(methodId));
  };

  const handlePay = async () => {
    try {
      dispatch(setLoading(true));
      const result = await dispatch(processPayment({
        method: selectedMethod,
        amount: totalAmount,
        orderId: 'ORD_35',
      })).unwrap();
      
      if (result.success) {
        dispatch(addToPaymentHistory(result.paymentDetails));
        dispatch(clearCart());
        Alert.alert(
          'Payment Successful',
          `Payment of $${totalAmount.toFixed(2)} processed successfully!`,
          [
            {
              text: 'OK',
              onPress: () => {
                console.log('Payment completed successfully');
              }
            }
          ]
        );
        navigate(ScreenNames.ProductListScreen)
      }
    } catch (error: any) {
      dispatch(setError(error.message || 'Payment failed. Please try again.'));
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <View style={styles.container}>
     <BackHeader
        title="Apply Coupon"
        onBackPress={handleBackPress}
      />
      <OrderInfo orderNumber="35" />

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      > 
        <AmountDisplay amount={`$${totalAmount.toFixed(2)}`} />
        
        <PaymentMethodsGrid
          methods={paymentMethods}
          selectedMethod={selectedMethod}
          onMethodSelect={handleMethodSelect}
        />
      </ScrollView>
      
      <PayButton 
        onPress={handlePay} 
        buttonText={loading ? 'Processing...' : 'Continue'}
        style={loading ? { opacity: 0.7 } : {}}
      />
    </View>
  );
};

export default PaymentScreen;

