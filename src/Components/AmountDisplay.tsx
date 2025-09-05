import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import Colors from '../assets/theme/Colors';
import { widthPercent, heightPercent, fontScale } from '../helpers/Responsive';
import CommonStyles from '../helpers/CommonStyles';

interface AmountDisplayProps {
  amount: string;
  style?: any;
}

const AmountDisplay = ({
  amount,
  style,
}: AmountDisplayProps) => {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.billInfo}>
        Bill created at 2025-12-31 | 02:26 PM
      </Text>
      <Text style={styles.amountLabel}>Amount</Text>
      <Text style={styles.amountValue}>{amount}</Text>
    </View>
  );
};

export default AmountDisplay;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: widthPercent('5%'),
    marginBottom: heightPercent('5%'),
    alignItems: 'center'
  },
  amountLabel: {
    ...CommonStyles.textSize16Regular,
    color: Colors.black_color,
    marginTop: heightPercent('2%'),
  },
  amountValue: {
    ...CommonStyles.textSize30ExtraBold,
    color: Colors.red_color,
    fontSize: fontScale('50'),
    marginTop: heightPercent('5%'),
  },
  billInfo: {
    ...CommonStyles.textSize14Medium,
    color: Colors.grey
  }
});
