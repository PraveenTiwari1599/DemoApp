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

interface ActionButtonsProps {
  onCancel: () => void;
  onProceed: () => void;
  cancelText?: string;
  proceedText?: string;
  style?: any;
}

const ActionButtons = ({
  onCancel,
  onProceed,
  cancelText = 'Cancel',
  proceedText = 'Proceed to Checkout',
  style,
}: ActionButtonsProps) => {
  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity
        style={styles.cancelButton}
        onPress={onCancel}
        activeOpacity={0.7}
      >
        <Text style={styles.cancelButtonText}>{cancelText}</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={styles.proceedButton}
        onPress={onProceed}
        activeOpacity={0.7}
      >
        <Text style={styles.proceedButtonText}>{proceedText}</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ActionButtons;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    paddingHorizontal: widthPercent('5%'),
    paddingTop: heightPercent('2%'),
    paddingBottom:heightPercent('1%'),
    gap: widthPercent('3%'),
  },
  cancelButton: {
    flex: 1,
    height: heightPercent('6%'),
    minHeight: 50,
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderColor:Colors.primary_color
  },
  cancelButtonText: {
    ...CommonStyles.textSize16Bold,
  },
  proceedButton: {
    flex: 2,
    height: heightPercent('6%'),
    minHeight: 50,
    borderRadius: 8,
    backgroundColor: Colors.primary_color,
    justifyContent: 'center',
    alignItems: 'center',
  },
  proceedButtonText: {
    ...CommonStyles.textSize16Bold,
    color: Colors.white_color,
  },
});
