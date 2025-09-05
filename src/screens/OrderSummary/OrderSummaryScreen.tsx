import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import BackHeader from '../../Components/BackHeader';
import OrderInfo from '../../Components/OrderInfo';
import OrderItem from '../../Components/OrderItem';
import SavingsCorner from '../../Components/SavingsCorner';
import OrderTotal from '../../Components/OrderTotal';
import ActionButtons from '../../Components/ActionButtons';
import Colors from '../../assets/theme/Colors';
import { heightPercent } from '../../helpers/Responsive';
import { goBack, navigate } from '../../navigation/RouterServices';
import ScreenNames from '../../navigation/ScreenNames';
import { increaseQuantity, decreaseQuantity, removeFromCart } from '../../redux/slices/cart/cartSlice';
import { styles } from './styles';

interface OrderItemData {
  id: string;
  name: string;
  price: string;
  quantity: number;
}

const OrderSummaryScreen = () => {
  const dispatch = useDispatch();
  
  const cartItems = useSelector((state: any) => state.cartReducer.items);
  
  const orderItems: OrderItemData[] = cartItems.map((item: any) => ({
    id: item.id,
    name: item.name,
    price: `$ ${item.price.toFixed(2)}`,
    quantity: item.quantity,
  }));

  const handleQuantityIncrease = (itemId: string) => {
    const cartItem = cartItems.find((item: any) => item.id === itemId);
    if (cartItem) {
      dispatch(increaseQuantity({
        id: itemId,
        size: cartItem.size,
        color: cartItem.color,
      }));
    }
  };

  const handleQuantityDecrease = (itemId: string) => {
    const cartItem = cartItems.find((item: any) => item.id === itemId);
    if (cartItem) {
      dispatch(decreaseQuantity({
        id: itemId,
        size: cartItem.size,
        color: cartItem.color,
      }));
    }
  };

  const handleRemoveItem = (itemId: string) => {
    const cartItem = cartItems.find((item: any) => item.id === itemId);
    if (cartItem) {
      dispatch(removeFromCart({
        id: itemId,
        size: cartItem.size,
        color: cartItem.color,
      }));
    }
  };

  const handleBackPress = () => {
 goBack();
  };

  const handleApplyCoupon = () => {
    console.log('Apply coupon pressed');
    navigate(ScreenNames.PromocodeScreen);
  };

  const handleCancel = () => {
 goBack();
  };

  const handleProceed = () => {
  navigate(ScreenNames.PaymentScreen)
  };

  const total = useSelector((state: any) => state.cartReducer.totalAmount);
  const taxes = 20;

  return (
    <View style={styles.container}>
      <BackHeader
        title="Order Summary"
        onBackPress={handleBackPress}
      />
      
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <OrderInfo orderNumber="35" />
        
        <View style={styles.orderInfoSection}>
          <Text style={styles.sectionTitle}>Order Info</Text>
          
          {orderItems.map((item, index) => (
            <OrderItem
              key={item.id}
              itemNumber={index + 1}
              itemName={item.name}
              price={item.price}
              quantity={item.quantity}
              onQuantityIncrease={() => handleQuantityIncrease(item.id)}
              onQuantityDecrease={() => handleQuantityDecrease(item.id)}
              onRemove={() => handleRemoveItem(item.id)}
            />
          ))}
        </View>
        
        <SavingsCorner onApplyCoupon={handleApplyCoupon} />
        
        <OrderTotal
          total={`$ ${total.toFixed(0)}`}
          taxes={`$ ${taxes}`}
        />
      </ScrollView>
      
      <ActionButtons
        onCancel={handleCancel}
        onProceed={handleProceed}
      />
    </View>
  );
};

export default OrderSummaryScreen;

