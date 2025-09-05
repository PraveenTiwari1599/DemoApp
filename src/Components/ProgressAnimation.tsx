import React, { memo, useEffect, useRef } from 'react';
import { Animated, View, type StyleProp, type ViewStyle } from 'react-native';
import { styles } from './styles';

interface ProgressAnimationProps {
  onSuccess: () => void;
  containerStyle?: StyleProp<ViewStyle>;
}
const ProgressAnimation = ({
  onSuccess,
  containerStyle,
}: ProgressAnimationProps) => {
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: false,
    }).start(({ finished }) => {
      if (finished) {
        onSuccess();
      }
    });
  }, []);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={[styles.progressContainer, containerStyle]}>
      <Animated.View
        style={[styles.loadingProgress, { width: progressWidth }]}
      />
    </View>
  );
};
export default memo(ProgressAnimation);
