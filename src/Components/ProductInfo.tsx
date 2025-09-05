import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import Colors from '../assets/theme/Colors';
import { widthPercent } from '../helpers/Responsive';
import CommonStyles from '../helpers/CommonStyles';

interface ProductInfoProps {
  productName: string;
  price: string;
  style?: any;
}

const ProductInfo = ({
  productName,
  price,
  style,
}: ProductInfoProps) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.nameContainer}>
        <Text style={styles.productName} numberOfLines={2}>
          {productName}
        </Text>
      </View>
      <View style={styles.priceContainer}>
        <Text style={styles.price}>{price}</Text>
      </View>
    </View>
  );
};

export default ProductInfo;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: widthPercent('5%'),
    marginBottom: 20,
    marginTop:10,
    borderBottomWidth:2,
    borderColor:Colors.primary_color,
    paddingBottom:16
  },
  nameContainer: {
    flex: 1,
    marginRight: widthPercent('3%'),
  },
  productName: {
    ...CommonStyles.textSize18SemiBold,
    color: Colors.black_color,
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    ...CommonStyles.textSize18ExtraBold,
    color: Colors.red_color,
  },
});
