import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Colors from '../assets/theme/Colors';
import { widthPercent, heightPercent } from '../helpers/Responsive';
import CommonStyles from '../helpers/CommonStyles';
import { Ionicons } from '../utils/VectorIcon';

interface SavingsCornerProps {
  onApplyCoupon: () => void;
  style?: any;
}

const SavingsCorner = ({
  onApplyCoupon,
  style,
}: SavingsCornerProps) => {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>Savings Corner</Text>
      
      <TouchableOpacity
        style={styles.couponContainer}
        onPress={onApplyCoupon}
        activeOpacity={0.7}
      >
        <View style={styles.leftSection}>
            <Ionicons name="pricetag" size={18} color={Colors.primary_color} />
          <Text style={styles.couponText}>Apply Coupon</Text>
        </View>
        
        <Ionicons name="chevron-forward" size={20}  />
      </TouchableOpacity>
    </View>
  );
};

export default SavingsCorner;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: widthPercent('5%'),
    marginVertical: heightPercent('4%'),
    borderRadius: 8,
    padding: widthPercent('3.5%'),
    borderColor:Colors.primary_color,
    borderWidth:1
  },
  title: {
    ...CommonStyles.textSize14SemiBold,
    color:Colors.grey,
    marginBottom: heightPercent('1%'),
  },
  couponContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginTop:5
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.primary_color,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: widthPercent('3%'),
  },
  couponText: {
    ...CommonStyles.textSize14SemiBold,
    marginLeft:5
  },
});
