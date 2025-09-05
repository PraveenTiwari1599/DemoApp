import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import Colors from '../assets/theme/Colors';
import { widthPercent, heightPercent } from '../helpers/Responsive';
import CommonStyles from '../helpers/CommonStyles';
import { Ionicons } from '../utils/VectorIcon';

interface BackHeaderProps {
  title: string;
  onBackPress?: () => void;
  showBackButton?: boolean;
}

const BackHeader = ({
  title,
  onBackPress,
  showBackButton = true,
}: BackHeaderProps) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.black_color} />
      <View style={styles.headerContent}>
        {showBackButton && (
          <TouchableOpacity
            onPress={onBackPress}
            activeOpacity={0.7}
          >
            <Ionicons name="chevron-back" size={26} color={Colors.black_color} />
          </TouchableOpacity>
        )}
        <Text style={styles.title}>{title}</Text>
        {!showBackButton && <View style={styles.placeholder} />}
      </View>
    </View>
  );
};

export default BackHeader;

const styles = StyleSheet.create({
  container: {
    paddingTop: heightPercent('2%'),
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: widthPercent('3%'),
    paddingBottom: heightPercent('2%'),
  },

  title: {
    ...CommonStyles.textSize18Bold,
    flex: 1,
    textAlign: 'center',
  },
  placeholder: {
    width: 32,
  },
});
