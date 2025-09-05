import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import Colors from '../assets/theme/Colors';
import { widthPercent, heightPercent } from '../helpers/Responsive';
import CommonStyles from '../helpers/CommonStyles';

interface OrderInfoProps {
  orderNumber: string;
  style?: any;
}

const OrderInfo = ({
  orderNumber,
  style,
}: OrderInfoProps) => {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.orderNumber}>Order #{orderNumber}</Text>
      <View style={styles.divider} />
    </View>
  );
};

export default OrderInfo;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: widthPercent('5%'),
    marginBottom: heightPercent('2%'),
    marginTop:heightPercent('0.4%'),
  },
  orderNumber: {
    ...CommonStyles.textSize18Bold,
    marginBottom: heightPercent('1%'),
  },
  divider: {
    height: 2.2,
    backgroundColor: Colors.primary_color,
    marginTop:5
  },
});
