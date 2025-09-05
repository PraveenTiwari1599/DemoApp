import React from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import ProductCard from './ProductCard';
import { widthPercent, heightPercent } from '../helpers/Responsive';
import CommonStyles from '../helpers/CommonStyles';
import Colors from '../assets/theme/Colors';

interface Product {
  id: string;
  name: string;
  productId: string;
  price: string;
  image?: string;
}

interface ProductGridProps {
  products: Product[];
  onProductPress?: (product: Product) => void;
  numColumns?: number;
}

const ProductGrid = ({
  products,
  onProductPress,
  numColumns = 2,
}: ProductGridProps) => {
  const renderProduct = ({ item, index }: { item: Product; index: number }) => {
    const isEven = index % 2 === 0;
    const marginRight = isEven ? widthPercent('2%') : 0;

    return (
      <ProductCard
        productName={item.name}
        productId={item.productId}
        price={item.price}
        image={item.image}
        onPress={() => onProductPress?.(item)}
        style={[styles.productCard, { marginRight }]}
      />
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={item => item.id}
        numColumns={numColumns}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={styles.row}
        ListEmptyComponent={() => {
          return (
            <View style={styles.emptyContainer}>
              <Text style={styles.emplyText}>{'No Data Found'}</Text>
            </View>
          );
        }}
      />
    </View>
  );
};

export default ProductGrid;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: widthPercent('5%'),
    paddingBottom: heightPercent('2%'),
  },
  row: {
    justifyContent: 'space-between',
  },
  productCard: {
    width: '48%',
  },
  emptyContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: heightPercent('55%'),
  },
  emplyText: {
    ...CommonStyles.textSize16Medium,
    color: Colors.text.regular,
  },
});
