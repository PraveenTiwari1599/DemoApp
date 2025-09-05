import { StyleSheet } from "react-native";
import Colors from "../../assets/theme/Colors";
import { heightPercent } from "../../helpers/Responsive";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop:heightPercent('6%'),
    backgroundColor:Colors.white_color
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: heightPercent('2%'),
  },
  orderInfoSection: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.grey,
  },
  });