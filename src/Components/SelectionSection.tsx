import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import Colors from '../assets/theme/Colors';
import { widthPercent, heightPercent } from '../helpers/Responsive';
import CommonStyles from '../helpers/CommonStyles';
import RadioButton from './RadioButton';

interface Option {
  label: string;
  price?: string;
  value: string;
}

interface SelectionSectionProps {
  title: string;
  options: Option[];
  selectedValue: string;
  onSelectionChange: (value: string) => void;
  style?: any;
}

const SelectionSection = ({
  title,
  options,
  selectedValue,
  onSelectionChange,
  style,
}: SelectionSectionProps) => {
  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>{title}<Text style={{ color: Colors.red_color }}>{'*'}</Text></Text>
      {options.map((option, index) => (
        <RadioButton
          key={index}
          label={option.label}
          price={option.price}
          selected={option.value === selectedValue}
          onPress={() => onSelectionChange(option.value)}
        />
      ))}
    </View>
  );
};

export default SelectionSection;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: widthPercent('5%'),
    marginBottom: heightPercent('2%'),
  },
  title: {
    ...CommonStyles.textSize14Medium,
    color: Colors.black_color,
    marginBottom: 5,
  },
});
