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

interface PaymentMethodButtonProps {
  title: string;
  icon: string;
  selected: boolean;
  onPress: () => void;
  style?: any;
}

const PaymentMethodButton = ({
  title,
  icon,
  selected,
  onPress,
  style,
}: PaymentMethodButtonProps) => {
  return (
    <TouchableOpacity
      style={[
        styles.container,
        selected && styles.selectedContainer,
        style,
      ]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {selected && (
        <View style={styles.checkmark}>
          <Ionicons name="checkmark" size={16} color={Colors.black_color} />
        </View>
      )}
      
      <View style={styles.iconContainer}>
        <Ionicons
          name={icon as any}
          size={34}
          color={selected ? Colors.white_color : Colors.grey}
        />
      </View>
      
      <Text style={[
        styles.title,
        selected && styles.selectedTitle,
      ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default PaymentMethodButton;

const styles = StyleSheet.create({
  container: {
    width: widthPercent('42.5%'),
    height: heightPercent('12%'),
    backgroundColor: Colors.white_color,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: Colors.primary_color,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    marginBottom: heightPercent('1%'),
  },
  selectedContainer: {
    backgroundColor: Colors.primary_color,
    borderColor: Colors.primary_color,
  },
  checkmark: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.white_color,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: heightPercent('1%'),
  },
  title: {
    ...CommonStyles.textSize18Medium,
    color: Colors.grey,
  },
  selectedTitle: {
    color: Colors.white_color,
  },
});
