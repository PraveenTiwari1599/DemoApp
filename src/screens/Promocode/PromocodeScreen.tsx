import React, { useState, useMemo } from 'react';
import {
  StyleSheet,
  View,
} from 'react-native';
import OrderInfo from '../../Components/OrderInfo';
import CouponInput from '../../Components/CouponInput';
import CouponList from '../../Components/CouponList';
import ApplyCouponButton from '../../Components/ApplyCouponButton';
import Colors from '../../assets/theme/Colors';
import { heightPercent } from '../../helpers/Responsive';
import { goBack, navigate } from '../../navigation/RouterServices';
import ScreenNames from '../../navigation/ScreenNames';
import { searchCoupons } from '../../helpers/SearchUtils';
import BackHeader from '../../Components/BackHeader';
import { styles } from './styles';

interface Coupon {
  id: string;
  discount: string;
  code: string;
  description: string;
  condition: string;
}

const PromocodeScreen = () => {
  const [appliedCoupons, setAppliedCoupons] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('')

  const coupons: Coupon[] = [
    {
      id: '1',
      discount: '40% OFF',
      code: 'FLATDEAL',
      description: 'Save $5 on this order!',
      condition: 'Use code FLATDEAL & get FLAT $5 Off on orders above $500',
    },
    {
      id: '2',
      discount: '20% OFF',
      code: 'WELCOME20',
      description: 'Save $5 on this order!',
      condition: 'Use code WELCOME20 & get 20% Off on first order',
    },
    {
      id: '3',
      discount: '20% OFF',
      code: 'SAVE15',
      description: 'Save $5 on this order!',
      condition: 'Use code SAVE15 & get 15% Off on orders above $100',
    },
    {
      id: '4',
      discount: '50% OFF',
      code: 'MEGA50',
      description: 'Mega discount offer',
      condition: 'Use code MEGA50 & get 50% Off on orders above $200',
    },
    {
      id: '5',
      discount: '10% OFF',
      code: 'QUICK10',
      description: 'Quick 10% discount',
      condition: 'Use code QUICK10 & get 10% Off on any order',
    },
    {
      id: '6',
      discount: '25% OFF',
      code: 'FESTIVE25',
      description: 'Festive season special',
      condition: 'Use code FESTIVE25 & get 25% Off on orders above $150',
    },
  ];

  const filteredCoupons = useMemo(() => {
    return searchCoupons(coupons, debouncedSearchQuery);
  }, [coupons, debouncedSearchQuery]);

  const handleBackPress = () => {
    goBack();
  };

  const handleApplyCouponCode = (code: string) => {
    setDebouncedSearchQuery(searchQuery)
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    query == '' && setDebouncedSearchQuery('');
  };

  const handleApplyCoupon = (coupon: Coupon) => {
    console.log('Apply coupon:', coupon);
    if (!appliedCoupons.includes(coupon.id)) {
      setAppliedCoupons(prev => [...prev, coupon.id]);
    }
  };

  const handleMoreDetails = (coupon: Coupon) => {
    console.log('More details for coupon:', coupon);
  };

  const handleApplySelectedCoupons = () => {
    navigate(ScreenNames.PaymentScreen);
  };

  return (
    <View style={styles.container}>
      <BackHeader
        title="Apply Coupon"
        onBackPress={handleBackPress}
      />
      <OrderInfo orderNumber="35" />

      <CouponInput
        onApply={handleApplyCouponCode}
        onSearchChange={handleSearchChange}
        searchQuery={searchQuery}
      />

      <CouponList
        coupons={filteredCoupons}
        onApplyCoupon={handleApplyCoupon}
        onMoreDetails={handleMoreDetails}
      />

      <ApplyCouponButton onCancel={() => goBack()} onProceed={() => handleApplySelectedCoupons()} />
    </View>
  );
};

export default PromocodeScreen;

