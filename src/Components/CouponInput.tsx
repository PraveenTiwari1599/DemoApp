import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Text,
} from 'react-native';
import Colors from '../assets/theme/Colors';
import { widthPercent, heightPercent } from '../helpers/Responsive';
import CommonStyles from '../helpers/CommonStyles';

interface CouponInputProps {
  onApply: (code: string) => void;
  onSearchChange?: (query: string) => void;
  searchQuery?: string;
  placeholder?: string;
  style?: any;
}

const CouponInput = ({
  onApply,
  onSearchChange,
  searchQuery = '',
  placeholder = 'Enter Coupon Code',
  style,
}: CouponInputProps) => {
  const [couponCode, setCouponCode] = useState('');

  const handleApply = () => {
    if (couponCode.trim()) {
      onApply(couponCode.trim());
    }
  };

  const handleTextChange = (text: string) => {
    setCouponCode(text);
    if (onSearchChange) {
      onSearchChange(text);
    }
  };

  return (
    <View style={[styles.container, style]}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={Colors.grey}
        value={couponCode}
        onChangeText={handleTextChange}
        autoCapitalize="characters"
        autoCorrect={false}
      />
      
      <TouchableOpacity
        style={styles.applyButton}
        onPress={handleApply}
        activeOpacity={0.7}
      >
        <Text style={styles.applyButtonText}>APPLY</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CouponInput;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: widthPercent('5%'),
    marginBottom: heightPercent('4%'),
    gap: widthPercent('3%'),
    marginTop: heightPercent('1%'),
      borderWidth: 1,
    borderColor: Colors.border_grey_color,
    borderRadius: 8,
  },
  input: {
    flex: 1,
    height: heightPercent('6%'),
    minHeight: 50,
    paddingHorizontal: 16,
    ...CommonStyles.textSize16Medium,
    color: Colors.black_color,
  },
  applyButton: {
    height: heightPercent('6%'),
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  applyButtonText: {
    ...CommonStyles.textSize16Bold,
    color:Colors.text.regular
  },
});
