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
import { AntDesign } from '../utils/VectorIcon';

interface ModalHeaderProps {
  title: string;
  onClose: () => void;
  showCloseButton?: boolean;
}

const ModalHeader = ({
  title,
  onClose,
  showCloseButton = true,
}: ModalHeaderProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.headerContent}>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
        {showCloseButton && (
          <View style={{ alignItems: 'flex-end' }}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={onClose}
              activeOpacity={0.7}
            >
              <AntDesign name="close" size={24} color={Colors.red_color} />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

export default ModalHeader;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white_color,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingVertical: 20
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: widthPercent('5%'),
    paddingBottom: heightPercent('2%'),
  },
  title: {
    ...CommonStyles.textSize20SemiBold,
    color: Colors.black_color,
    flex: 1,
    marginRight: widthPercent('3%'),
    textAlign: 'center'
  },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeIcon: {
    color: Colors.white_color,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
