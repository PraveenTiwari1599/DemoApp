import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Colors from '../assets/theme/Colors';
import { widthPercent, heightPercent } from '../helpers/Responsive';
import CommonStyles from '../helpers/CommonStyles';
import { Ionicons } from '../utils/VectorIcon';
import { navigate } from '../navigation/RouterServices';
import ScreenNames from '../navigation/ScreenNames';

interface SearchBarProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  onSearchPress?: () => void;
  onBarcodePress?: () => void;
}

const SearchBar = ({
  placeholder = 'Search by department, item...',
  value,
  onChangeText,
  onSearchPress,
  onBarcodePress,
}: SearchBarProps) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => {
    setIsFocused(true);
  };

  const handleBlur = () => {
    setIsFocused(false);
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TouchableOpacity
          style={styles.searchIcon}
          onPress={onSearchPress}
          activeOpacity={0.7}
        >
          <Ionicons name="search" size={25} color={Colors.grey} />
        </TouchableOpacity>

        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={Colors.text.light}
          value={value}
          onChangeText={onChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          returnKeyType="search"
          onSubmitEditing={onSearchPress}
        />
      </View>
      <TouchableOpacity
        style={styles.filterIcon}
        onPress={onBarcodePress}
        activeOpacity={0.7}
      >
        <Ionicons name="barcode-sharp" size={50} color={Colors.primary_color} />
      </TouchableOpacity>
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: widthPercent('5%'),
    marginBottom: heightPercent('2.5%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white_color,
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: heightPercent('5.5%'),
    minHeight: 48,
    width: '87%',
    borderColor: Colors.border_grey_color,
  },
  searchIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    ...CommonStyles.textSize14Medium,
    color: Colors.text.dark,
    paddingVertical: 0,
  },
  filterIcon: {
    marginLeft: 5,
  },
});
