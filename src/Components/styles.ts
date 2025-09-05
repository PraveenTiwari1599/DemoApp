import { StyleSheet } from "react-native";
import { heightPercent, widthPercent } from '../helpers/Responsive';
import CommonStyles from '../helpers/CommonStyles';
import Colors from '../assets/theme/Colors';

export const styles = StyleSheet.create({
  container: {
    marginBottom: heightPercent('2%'),
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white_color,
    borderWidth: 1.5,
    borderRadius: 8,
    paddingHorizontal: 16,
    height: heightPercent('6%'),
    minHeight: 50,
  },
  input: {
    flex: 1,
    ...CommonStyles.textSize16Regular,
    color: Colors.dark_grey_color,
    paddingVertical: 0,
  },
  clearButton: {
    marginLeft: 8,
    marginRight: 2,
  },
  clearIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.primary_color,
    justifyContent: 'center',
    alignItems: 'center',
  },
  clearIconText: {
    color: Colors.white_color,
    fontSize: 12,
    fontWeight: 'bold',
  },
  passwordToggle: {
    marginLeft: 8,
  },
  passwordIcon: {
    fontSize: 18,
  },
  progressContainer: {
    width: widthPercent('60%'),
    height: 8,
    backgroundColor: Colors.border_grey_color,
    borderRadius: 4,
    overflow: 'hidden',
    marginTop: 20,
  },
  loadingProgress: {
    width: '60%',
    height: '100%',
    backgroundColor: Colors.black_color,
    borderRadius: 4,
  },
  button: {
    backgroundColor: Colors.black_color,
    alignSelf: 'center',
    borderRadius: 4,
    marginTop: heightPercent('6%'),
    height: heightPercent('5.4%'),
    marginBottom: heightPercent('3.5%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    ...CommonStyles.textSize13Medium,
    color: Colors.white_color,
    textAlign: 'center',
  },
 
  });