import React, { memo } from 'react';
import { Platform } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

interface KeyboardScrollViewProps {
  children: React.ReactNode;
}
const KeyboardScrollView = ({ children }: KeyboardScrollViewProps) => {
  return (
    <KeyboardAwareScrollView
      enableOnAndroid
      extraHeight={150}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      extraScrollHeight={Platform.OS === 'android' ? 10 : 0}
      keyboardOpeningTime={0}
      enableAutomaticScroll
      contentContainerStyle={{
        paddingHorizontal: 15,
        paddingBottom: 0,
        flexGrow: 1,
      }}
    >
      {children}
    </KeyboardAwareScrollView>
  );
};
export default memo(KeyboardScrollView);
