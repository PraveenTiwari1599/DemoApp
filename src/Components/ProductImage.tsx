import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  Text,
} from 'react-native';
import Colors from '../assets/theme/Colors';
import { widthPercent, heightPercent } from '../helpers/Responsive';

interface ProductImageProps {
  imageUrl?: string;
  productName: string;
  style?: any;
}

const ProductImage = ({
  imageUrl,
  productName,
  style,
}: ProductImageProps) => {
  return (
    <View style={[styles.container, style]}>
      {imageUrl ? (
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          resizeMode="cover"
        />
      ) : (
        <View style={styles.placeholderContainer}>
          <Text style={styles.placeholderText}>📦</Text>
        </View>
      )}
    </View>
  );
};

export default ProductImage;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: heightPercent('2%'),
  },
  image: {
    width: widthPercent('80%'),
    height: heightPercent('22%'),
    borderRadius: 12,
    backgroundColor: Colors.soft_grey_color,
  },
  placeholderContainer: {
    width: widthPercent('80%'),
    height: heightPercent('25%'),
    borderRadius: 12,
    backgroundColor: Colors.soft_grey_color,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 48,
    color: Colors.grey,
  },
});
