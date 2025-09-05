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

interface RadioButtonProps {
  label: string;
  price?: string;
  selected: boolean;
  onPress: () => void;
  style?: any;
}

const RadioButton = ({
  label,
  price,
  selected,
  onPress,
  style,
}: RadioButtonProps) => {
  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.leftSection}>
        <View style={[styles.radioCircle, selected && styles.selectedRadio]}>
          {selected && (
            <View style={styles.radioInner} />
          )}
        </View>
        <Text style={styles.label}>
          {label}
        </Text>
      </View>
      {price && (
        <Text style={[styles.price, selected && styles.selectedPrice]}>
          {price}
        </Text>
      )}
    </TouchableOpacity>
  );
};

export default RadioButton;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: heightPercent('1.5%'),
    paddingHorizontal: widthPercent('2%'),
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  radioCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: Colors.border_grey_color,
    marginRight: widthPercent('3%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedRadio: {
    borderColor: Colors.primary_color,
  },
  radioInner: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: Colors.primary_color,
  },
  label: {
    ...CommonStyles.textSize15Regular,
    color: Colors.dark_grey_color,
  },
  price: {
    ...CommonStyles.textSize15SemiBold,
  },
  selectedPrice: {
    ...CommonStyles.textSize15SemiBold,
    color: Colors.red_color,
  },
});
