import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import Colors from '../assets/theme/Colors';
import { widthPercent, heightPercent } from '../helpers/Responsive';
import CommonStyles from '../helpers/CommonStyles';

interface OrderTotalProps {
  total: string;
  taxes: string;
  style?: any;
}

const OrderTotal = ({
  total,
  taxes,
  style,
}: OrderTotalProps) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalAmount}>{total}</Text>
      </View>
      
      <View style={styles.taxesRow}>
        <Text style={styles.totalLabel}>Taxes</Text>
        <Text style={styles.taxesAmount}>{taxes}</Text>
      </View>
    </View>
  );
};

export default OrderTotal;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: widthPercent('5%'),
    marginBottom: heightPercent('2%'),
    alignItems:'flex-end'
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: heightPercent('1%'),
  },
  totalLabel: {
    ...CommonStyles.textSize16Medium,
    color:Colors.grey,
    marginRight:10
  },
  totalAmount: {
    ...CommonStyles.textSize22Bold,
    color: Colors.red_color,
  },
  taxesRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  taxesAmount: {
    ...CommonStyles.textSize17Bold,
     color: Colors.dark_grey_color,
  },
});
