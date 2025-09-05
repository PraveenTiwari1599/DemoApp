import React, { useState, memo } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  type StyleProp,
  type ViewStyle,
  type TextStyle,
} from 'react-native';
import Colors from '../assets/theme/Colors';

import { Entypo, Ionicons } from '../utils/VectorIcon';
import { styles } from './styles';

interface InputFieldProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  secureTextEntry?: boolean;
  showClearButton?: boolean;
  showPasswordToggle?: boolean;
  style?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  placeholderTextColor?: string;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  autoCorrect?: boolean;
  multiline?: boolean;
  numberOfLines?: number;
  maxLength?: number;
  editable?: boolean;
  onFocus?: () => void;
  onBlur?: () => void;
  onSubmitEditing?: () => void;
  returnKeyType?: 'done' | 'go' | 'next' | 'search' | 'send';
  blurOnSubmit?: boolean;
}

const InputField = ({
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  showClearButton = false,
  showPasswordToggle = false,
  style,
  inputStyle,
  placeholderTextColor = Colors.medium_grey_color,
  autoCapitalize = 'none',
  keyboardType = 'default',
  autoCorrect = false,
  multiline = false,
  numberOfLines = 1,
  maxLength,
  editable = true,
  onFocus,
  onBlur,
  onSubmitEditing,
  returnKeyType = 'done',
  blurOnSubmit = true,
}: InputFieldProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleFocus = () => {
    setIsFocused(true);
    onFocus?.();
  };

  const handleBlur = () => {
    setIsFocused(false);
    onBlur?.();
  };

  const handleClear = () => {
    onChangeText('');
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const getBorderColor = () => {
    if (isFocused) {
      return Colors.primary_color;
    }
    return Colors.border_grey_color;
  };

  const getPasswordIcon = () => {
    if (showPassword) {
      return <Ionicons name="eye-off" size={23} color={Colors.grey} />;
    }
    return <Ionicons name="eye" size={23} color={Colors.grey} />;
  };

  return (
    <View style={[styles.container, style]}>
      <View style={[styles.inputContainer, { borderColor: getBorderColor() }]}>
        <TextInput
          style={[styles.input, inputStyle]}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry && !showPassword}
          autoCapitalize={autoCapitalize}
          keyboardType={keyboardType}
          autoCorrect={autoCorrect}
          multiline={multiline}
          numberOfLines={numberOfLines}
          maxLength={maxLength}
          editable={editable}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onSubmitEditing={onSubmitEditing}
          returnKeyType={returnKeyType}
          blurOnSubmit={blurOnSubmit}
        />

        {/* Clear button */}
        {showClearButton && value.length > 0 && (
          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClear}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <View style={styles.clearIcon}>
              <Entypo name="cross" size={13} color={Colors.white_color} />
            </View>
          </TouchableOpacity>
        )}

        {/* Password toggle button */}
        {showPasswordToggle && value.length > 0 && (
          <TouchableOpacity
            style={styles.passwordToggle}
            onPress={togglePasswordVisibility}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            activeOpacity={0.7}
          >
            {getPasswordIcon()}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default memo(InputField);

