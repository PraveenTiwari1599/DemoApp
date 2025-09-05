import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Colors from '../assets/theme/Colors';
import { widthPercent } from '../helpers/Responsive';
import CommonStyles from '../helpers/CommonStyles';
import { AntDesign } from '../utils/VectorIcon';

interface QuantitySelectorProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  style?: any;
}

const QuantitySelector = ({
  quantity,
  onIncrease,
  onDecrease,
  style,
}: QuantitySelectorProps) => {
  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity
        style={styles.decreaseButton}
        onPress={onDecrease}
        activeOpacity={0.7}
      >
        <AntDesign name="minus" size={22} color={Colors.black_color} />
      </TouchableOpacity>

      <View style={styles.quantityContainer}>
        <Text style={styles.quantityText}>{quantity}</Text>
      </View>

      <TouchableOpacity
        style={styles.increaseButton}
        onPress={onIncrease}
        activeOpacity={0.7}
      >
        <AntDesign name="plus" size={16} color={Colors.white_color} />
      </TouchableOpacity>
    </View>
  );
};

export default QuantitySelector;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  decreaseButton: {
    width: 26,
    height: 26,
    borderRadius: 4,
    backgroundColor: Colors.exLightGrey,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: widthPercent('2%'),
  },
  buttonText: {
    ...CommonStyles.textSize17Bold,
  },
  quantityContainer: {
    minWidth: 40,
    alignItems: 'center',
    marginHorizontal: widthPercent('2%'),
  },
  quantityText: {
    ...CommonStyles.textSize15Bold,
  },
  increaseButton: {
    width: 26,
    height: 26,
    borderRadius: 6,
    backgroundColor: Colors.primary_color,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: widthPercent('2%'),
  },
  increaseButtonText: {
    ...CommonStyles.textSize16Bold,
    color: Colors.white_color,
  },
});
