import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { useDispatch } from 'react-redux';
import CustomModal from '../../Components/Modal';
import ModalHeader from '../../Components/ModalHeader';
import ProductImage from '../../Components/ProductImage';
import ProductInfo from '../../Components/ProductInfo';
import SelectionSection from '../../Components/SelectionSection';
import AddToCartButton from '../../Components/AddToCartButton';
import Colors from '../../assets/theme/Colors';
import { heightPercent } from '../../helpers/Responsive';
import { navigate } from '../../navigation/RouterServices';
import ScreenNames from '../../navigation/ScreenNames';
import { addToCart } from '../../redux/slices/cart/cartSlice';
import { styles } from './styles';

interface Product {
  id: string;
  name: string;
  productId: string;
  price: string;
  image?: string;
}

interface CartModalProps {
  visible: boolean;
  onClose: () => void;
  product: Product | null;
}

const CartModal = ({
  visible,
  onClose,
  product,
}: CartModalProps) => {
  const dispatch = useDispatch();
  const [selectedSize, setSelectedSize] = useState('Small');
  const [selectedColor, setSelectedColor] = useState('Blue');
  const [loading, setLoading] = useState(false);

  if (!product) return null;

  const sizeOptions = [
    { label: 'Small', price: '+ $0', value: 'Small' },
    { label: 'Medium', price: '+ $0', value: 'Medium' },
    { label: 'Large', price: '+ $0', value: 'Large' },
    { label: 'Extra Large', price: '+ $0', value: 'Extra Large' },
  ];

  const colorOptions = [
    { label: 'Blue', price: '+ $0', value: 'Blue' },
    { label: 'Black', price: '+ $20', value: 'Black' },
  ];

  const handleAddToCart = async () => {
    setLoading(true);
    
    // Convert price string to number (remove $ and convert to number)
    const price = parseFloat(product.price.replace('$', ''));
    
    // Add to cart using Redux
    dispatch(addToCart({
      id: product.id,
      name: product.name,
      price: price,
      image: product.image || '',
      size: selectedSize,
      color: selectedColor,
    }));
    
    setLoading(false);
    onClose(); // Close the modal
    navigate(ScreenNames.OrderSummaryScreen); // Navigate to OrderSummary
  };

  return (
    <CustomModal
      visible={visible}
      onClose={onClose}
      animationType="slide"
    >
      <ModalHeader
        title={product.name}
        onClose={onClose}
      />
      
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <ProductImage
          imageUrl={product.image}
          productName={product.name}
        />
        
        <ProductInfo
          productName={product.name}
          price={product.price}
        />
        
        <SelectionSection
          title="Choose any one (0/1)"
          options={sizeOptions}
          selectedValue={selectedSize}
          onSelectionChange={setSelectedSize}
        />
        
        <SelectionSection
          title="Choose any one (0/1)"
          options={colorOptions}
          selectedValue={selectedColor}
          onSelectionChange={setSelectedColor}
        />
      </ScrollView>
      
      <AddToCartButton
        onPress={handleAddToCart}
        loading={loading}
        buttonText="Add to Cart"
      />
    </CustomModal>
  );
};

export default CartModal;

