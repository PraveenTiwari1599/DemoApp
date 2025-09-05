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

interface AddToCartButtonProps {
  onPress: () => void;
  loading?: boolean;
  buttonText?: string;
  style?: any;
}

const AddToCartButton = ({
  onPress,
  loading = false,
  buttonText = 'Add to Cart',
  style,
}: AddToCartButtonProps) => {
  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity
        style={styles.button}
        onPress={onPress}
        activeOpacity={0.8}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Adding...' : buttonText}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default AddToCartButton;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: widthPercent('5%'),
    paddingVertical: heightPercent('2%'),
    backgroundColor: Colors.white_color,
  },
  button: {
    backgroundColor: Colors.primary_color,
    height: heightPercent('6%'),
    minHeight: 50,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.primary_color,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    ...CommonStyles.textSize16Bold,
    color: Colors.white_color,
  },
});
