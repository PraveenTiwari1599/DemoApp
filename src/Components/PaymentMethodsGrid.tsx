import React from 'react';
import {
  View,
  StyleSheet,
  FlatList,
} from 'react-native';
import PaymentMethodButton from './PaymentMethodButton';
import { widthPercent, heightPercent } from '../helpers/Responsive';

interface PaymentMethod {
  id: string;
  title: string;
  icon: string;
  name:string
}

interface PaymentMethodsGridProps {
  methods: PaymentMethod[];
  selectedMethod: string;
  onMethodSelect: (methodId: string) => void;
  style?: any;
}

const PaymentMethodsGrid = ({
  methods,
  selectedMethod,
  onMethodSelect,
  style,
}: PaymentMethodsGridProps) => {
  return (
    <View style={[styles.container, style]}>
      <FlatList
        data={methods}
        numColumns={2}
        renderItem={({ item, index }) => {
          return (
            <PaymentMethodButton
              key={item.id}
              title={item.name}
              icon={item.icon}
              selected={item.id === selectedMethod}
              onPress={() => onMethodSelect(item.id)}
              style={styles.button}
            />
          )
        }}
      />
    </View>
  );
};

export default PaymentMethodsGrid;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: widthPercent('5%'),
    marginBottom: heightPercent('4%'),
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: heightPercent('2%'),
  },
  button: {
    marginHorizontal: widthPercent('1%'),
  },
});
