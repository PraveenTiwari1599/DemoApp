import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
} from 'react-native';
import CouponCard from './CouponCard';
import Colors from '../assets/theme/Colors';
import { heightPercent } from '../helpers/Responsive';

interface Coupon {
  id: string;
  discount: string;
  code: string;
  description: string;
  condition: string;
}

interface CouponListProps {
  coupons: Coupon[];
  onApplyCoupon: (coupon: Coupon) => void;
  onMoreDetails: (coupon: Coupon) => void;
  style?: any;
}

const CouponList = ({
  coupons,
  onApplyCoupon,
  onMoreDetails,
  style,
}: CouponListProps) => {
  return (
    <View style={[styles.container, style]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {coupons.map((coupon, index) => (
          <CouponCard
            key={coupon.id}
            discount={coupon.discount}
            code={coupon.code}
            description={coupon.description}
            condition={coupon.condition}
            onApply={() => onApplyCoupon(coupon)}
            onMore={() => onMoreDetails(coupon)}
            style={index === coupons.length - 1 ? styles.lastCard : undefined}
          />
        ))}
      </ScrollView>
    </View>
  );
};

export default CouponList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: heightPercent('2%'),
  },
  lastCard: {
    marginBottom: heightPercent('4%'),
  },
});
