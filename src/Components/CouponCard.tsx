import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Colors from '../assets/theme/Colors';
import { widthPercent, heightPercent } from '../helpers/Responsive';
import CommonStyles from '../helpers/CommonStyles';

interface CouponCardProps {
  discount: string;
  code: string;
  description: string;
  condition: string;
  onApply: () => void;
  onMore: () => void;
  style?: any;
}

const CouponCard = ({
  discount,
  code,
  description,
  condition,
  onApply,
  onMore,
  style,
}: CouponCardProps) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.discountStrip}>
        <View style={styles.discountTextWrapper}>
          <Text
            style={styles.discountText}
            numberOfLines={1}
            ellipsizeMode="clip"
          >
            {discount}
          </Text>
        </View>
      </View>

      <View style={styles.rightContent}>
        <View style={styles.content}>
          <View style={styles.mainContent}>
            <Text style={styles.codeText}>{code}</Text>
            <Text style={styles.descriptionText}>{description}</Text>
          </View>

          <View style={styles.applyButtonWrapper}>
            <TouchableOpacity onPress={onApply} activeOpacity={0.7}>
              <Text style={styles.applyButtonText}>APPLY</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.conditionContainer}>
          <Text style={styles.conditionText}>{condition}</Text>
          <TouchableOpacity
            style={styles.moreButton}
            onPress={onMore}
            activeOpacity={0.7}
          >
            <Text style={styles.moreText}>+ MORE</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default CouponCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.white_color,
    borderRadius: 8,
    marginHorizontal: widthPercent('5%'),
    marginBottom: heightPercent('2%'),
    shadowColor: Colors.black_color,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  discountStrip: {
    width: widthPercent('12%'),
    backgroundColor: Colors.primary_color,
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
    overflow: 'visible',
  },
  discountTextWrapper: {
    transform: [{ rotate: '-90deg' }], 
    justifyContent: 'center',
    alignItems: 'center',
    width:widthPercent('50%')
  },
  discountText: {
    ...CommonStyles.textSize17ExtraBold,
    color: Colors.white_color,
    textAlign: 'center',
    includeFontPadding: false,
  },
  rightContent: {
    flex: 1,
  },
  content: {
    padding: widthPercent('4%'),
    flexDirection: 'row',
    width: '100%',
  },
  mainContent: {
    width: '70%',
  },
  applyButtonWrapper: {
    alignItems: 'flex-end',
    width: '20%',
  },
  codeText: {
    ...CommonStyles.textSize16Bold,
    color: Colors.black_color,
    marginBottom: 4,
  },
  descriptionText: {
    ...CommonStyles.textSize14Medium,
    color: Colors.primary_color,
  },
  applyButtonText: {
    ...CommonStyles.textSize15Bold,
    color: Colors.primary_color,
  },
  divider: {
    borderStyle: 'dashed',
    borderBottomWidth: 1,
    borderColor: Colors.border_grey_color,
    width: widthPercent('65%'),
    marginLeft: widthPercent('5%'),
  },
  conditionContainer: {
    paddingHorizontal: 20,
    width: '90%',
    paddingVertical: 10,
  },
  conditionText: {
    ...CommonStyles.textSize13Medium,
    color: Colors.grey,
    marginRight: widthPercent('2%'),
  },
  moreButton: {
    paddingVertical: 4,
    marginTop: 5,
  },
  moreText: {
    ...CommonStyles.textSize12Bold,
  },
});
