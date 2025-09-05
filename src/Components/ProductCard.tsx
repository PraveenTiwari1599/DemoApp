import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Colors from '../assets/theme/Colors';
import { heightPercent } from '../helpers/Responsive';
import CommonStyles from '../helpers/CommonStyles';

interface ProductCardProps {
  productName: string;
  productId: string;
  price: string;
  image?: string;
  onPress?: () => void;
  style?: any;
}

const ProductCard = ({
  productName,
  productId,
  price,
  image,
  onPress,
  style,
}: ProductCardProps) => {
  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <View style={styles.textContainer}>
          <Text style={styles.productName} numberOfLines={2}>
            {productName}
          </Text>
          <Text style={styles.productId}>{productId}</Text>
        </View>
      </View>
      <View style={{ flexDirection: 'row' }}>
        <View style={{ flex: 1, justifyContent: 'flex-end' }}>
          <Text style={styles.price}>{price}</Text>
        </View>
        <View style={styles.imageContainer}>
          {image ? (
            <Image source={{ uri: image }} style={styles.productImage} />
          ) : (
            <View style={styles.placeholderImage}>
              <Text style={styles.placeholderText}>📦</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white_color,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.primary_color,
    marginBottom: heightPercent('2%'),
    padding: 12,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
    marginRight: 12,
  },
  productName: {
    ...CommonStyles.textSize14SemiBold,
    color: Colors.black_color,
  },
  productId: {
    ...CommonStyles.textSize13Medium,
    color: Colors.text.regular,
  },
  price: {
    ...CommonStyles.textSize16Bold,
    color: Colors.red_color,
  },
  imageContainer: {
    alignItems: 'center',
  },
  productImage: {
    width: 52,
    height: 52,
    borderRadius: 8,
    resizeMode: 'cover',
  },
  placeholderImage: {
    width: 52,
    height: 52,
    borderRadius: 8,
    backgroundColor: Colors.soft_grey_color,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 24,
  },
});
