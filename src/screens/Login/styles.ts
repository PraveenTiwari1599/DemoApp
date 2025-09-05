import { StyleSheet } from "react-native";
import Colors from "../../assets/theme/Colors";
import { heightPercent } from "../../helpers/Responsive";
import CommonStyles from "../../helpers/CommonStyles";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white_color,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: heightPercent('4%'),
  },
  welcomeText: {
    ...CommonStyles.textSize28Bold,
    color: Colors.dark_grey_color,
    textAlign: 'center',
    marginBottom: heightPercent('1%'),
  },
  subtitleText: {
    ...CommonStyles.textSize14Regular,
    color: Colors.medium_grey_color,
    textAlign: 'center',
  },
  loginButton: {
    backgroundColor: Colors.primary_color,
    width: '100%',
    alignSelf: 'center',
    borderRadius: 8,
    marginTop: heightPercent('1%'),
    height: heightPercent('6%'),
    marginBottom: heightPercent('2%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginButtonText: {
    ...CommonStyles.textSize16Bold,
    color: Colors.white_color,
    textAlign: 'center',
  },
  forgotPasswordContainer: {
    alignSelf: 'flex-end',
    marginTop: heightPercent('1%'),
  },
  forgotPasswordText: {
    ...CommonStyles.textSize14Regular,
    color: Colors.red_color,
    textAlign: 'right',
  },
  });