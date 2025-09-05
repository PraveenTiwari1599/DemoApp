import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Image,
  Alert,
} from 'react-native';
import Colors from '../assets/theme/Colors';
import { widthPercent, heightPercent } from '../helpers/Responsive';
import CommonStyles from '../helpers/CommonStyles';
import { FontAwesome } from '../utils/VectorIcon';
import { AppToast } from '../helpers/CommonResource';

interface HeaderProps {
  userName: string;
  profileImage?: string;
  cartCount?: number;
  onProfilePress?: () => void;
  onCartPress?: any;
}

const Header = ({
  userName,
  cartCount = 0,
  onProfilePress,
  onCartPress,
}: HeaderProps) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white_color} />
      <View
        style={{
          alignItems: 'flex-end',
          paddingHorizontal: widthPercent('3%'),
        }}
      >
        <TouchableOpacity
          style={styles.cartContainer}
          onPress={() =>
            cartCount > 0
              ? onCartPress()
              : Alert.alert('Sorry!', 'Please add items to cart')
          }
          activeOpacity={0.7}
        >
          <FontAwesome
            name="pause-circle"
            size={36}
            color={Colors.black_color}
          />
          {cartCount > 0 && (
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>
      <View style={styles.headerContent}>
        <View style={styles.leftSection}>
          <TouchableOpacity
            style={styles.profileContainer}
            onPress={onProfilePress}
            activeOpacity={0.7}
          >
            <View style={styles.profileImage}>
              <Image
                source={{
                  uri: 'https://e7.pngegg.com/pngimages/799/987/png-clipart-computer-icons-avatar-icon-design-avatar-heroes-computer-wallpaper-thumbnail.png',
                }}
                style={styles.profileImage}
              />
            </View>
          </TouchableOpacity>
          <View style={styles.greetingContainer}>
            <Text style={styles.greetingText}>Hi {userName}!</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.white_color,
    paddingTop: heightPercent('2%'),
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: widthPercent('5%'),
    paddingBottom: heightPercent('1%'),
  },
  timeText: {
    ...CommonStyles.textSize16Bold,
    color: Colors.black_color,
  },
  statusIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: widthPercent('5%'),
    paddingBottom: heightPercent('2.5%'),
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  profileContainer: {
    marginRight: widthPercent('3%'),
  },
  profileImage: {
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: 'center',
    alignItems: 'center',
  },

  greetingContainer: {
    flex: 1,
  },
  greetingText: {
    ...CommonStyles.textSize30Bold,
    color: Colors.black_color,
  },
  cartContainer: {
    position: 'relative',
    paddingHorizontal: 8,
    paddingTop: 8,
  },
  cartBadge: {
    position: 'absolute',
    top: 6,
    right: -3,
    backgroundColor: Colors.primary_color,
    borderRadius: 11,
    minWidth: 22,
    height: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    ...CommonStyles.textSize14Bold,
    color: Colors.white_color,
  },
});
