import React, { useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';

import ScreenNames from './ScreenNames';
import SplashScreen from '../screens/SplashScreen';
import { LoginScreen } from '../screens/Login';
import { ProductListScreen } from '../screens/ProductList';
import { OrderSummaryScreen } from '../screens/OrderSummary';
import { PromocodeScreen } from '../screens/Promocode';
import { PaymentScreen } from '../screens/Payment';
import { NavigationRef } from './RouterServices';
import BarcodeScanner from '../screens/ProductList/BarcodeScanner';

const Stack = createNativeStackNavigator();
const AppNavigator = () => {
  return (
    <NavigationContainer ref={NavigationRef}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          gestureEnabled: true,
        }}
        initialRouteName={ScreenNames.SplashScreen}
      >
        <Stack.Screen
          name={ScreenNames.SplashScreen}
          component={SplashScreen}
        />
        <Stack.Screen name={ScreenNames.LoginScreen} component={LoginScreen} />
        <Stack.Screen
          name={ScreenNames.ProductListScreen}
          component={ProductListScreen}
        />
        <Stack.Screen
          name={ScreenNames.OrderSummaryScreen}
          component={OrderSummaryScreen}
        />
        <Stack.Screen
          name={ScreenNames.PromocodeScreen}
          component={PromocodeScreen}
        />
        <Stack.Screen
          name={ScreenNames.PaymentScreen}
          component={PaymentScreen}
        />
        <Stack.Screen
          name={ScreenNames.BarcodeScanner}
          component={BarcodeScanner}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
