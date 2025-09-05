import {Alert, Platform} from 'react-native';
import Colors from '../assets/theme/Colors';
import Toast from 'react-native-simple-toast';

export const CommonResource = {
  isPlatform: Platform.OS === 'ios' ? 'ios' : 'android',
  baseUrl: `https://dev.prematix.in/api/v1`,
};

export const AlertBox = (title?: string, text?: string) => {
  Alert.alert(title || '', text || '');
};

export const AppToast = (text: any) => {
  Toast.showWithGravity(text, Toast.LONG, Toast.BOTTOM, {
    tapToDismissEnabled: true,
    backgroundColor: Colors.grey,
    textColor: Colors.white_color,
  });
};