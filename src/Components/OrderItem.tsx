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
import QuantitySelector from './QuantitySelector';
import { Ionicons } from '../utils/VectorIcon';

interface OrderItemProps {
  itemNumber: number;
  itemName: string;
  price: string;
  quantity: number;
  onQuantityIncrease: () => void;
  onQuantityDecrease: () => void;
  onRemove: () => void;
  style?: any;
}

const OrderItem = ({
  itemNumber,
  itemName,
  price,
  quantity,
  onQuantityIncrease,
  onQuantityDecrease,
  onRemove,
  style,
}: OrderItemProps) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.itemHeader}>
        <Text style={styles.itemNumber}>{itemNumber}.</Text>
        <Text style={styles.itemName}>{itemName}</Text>
        <QuantitySelector
          quantity={quantity}
          onIncrease={onQuantityIncrease}
          onDecrease={onQuantityDecrease}
        />
      </View>
      
      <View style={styles.itemFooter}>
        <TouchableOpacity
          style={styles.removeContainer}
          onPress={onRemove}
          activeOpacity={0.7}
        >
          <Ionicons name="trash-outline" size={16} color={Colors.red_color} />
          <Text style={styles.removeText}>Remove Item</Text>
        </TouchableOpacity>
        
        <Text style={styles.price}>{price}</Text>
      </View>
    </View>
  );
};

export default OrderItem;

const styles = StyleSheet.create({
  container: {
    paddingVertical: heightPercent('2%'),
    borderBottomWidth: 1,
    borderBottomColor: Colors.text.light,
  },
  itemHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: heightPercent('1%'),
  },
  itemNumber: {
    ...CommonStyles.textSize15Bold,
    marginRight: widthPercent('2%'),
  },
  itemName: {
    ...CommonStyles.textSize15Bold,
    flex: 1,
    marginRight: widthPercent('3%'),
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft:20,
    marginTop:5
  },
  removeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  removeText: {
    ...CommonStyles.textSize14Medium,
    color: Colors.red_color,
    marginLeft: widthPercent('1%'),
  },
  price: {
    ...CommonStyles.textSize14Bold,
      color: Colors.red_color
  },
});
