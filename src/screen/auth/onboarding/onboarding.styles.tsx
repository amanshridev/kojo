import { Dimensions, Platform, StyleSheet } from "react-native";
import { color } from "../../../theme/colors";

export const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: color.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'center',
    paddingTop: 10,
  },
  illustrationContainer: {
    alignItems: 'center',
    marginBottom: 48,
  },
  illustration: {
    width: 400,
    height: 555,
  },
  img:
  {
    height: 72,
    width: 72,
    resizeMode: "contain"
  }
  ,
  title: {
    fontSize: 30,
    color: color.black,
    marginBottom: 10,
    lineHeight: 44,
    bottom: 10
  },
  subtitle: {
    fontSize: 15,
    color: 'black',
    lineHeight: 24,
    textAlign: 'left',
    bottom: 21

  },
  footer: {
    paddingHorizontal: 24,
    paddingBottom: 12,
    alignItems: 'flex-end',
  },
  nextButtonOuter: {

  },
  nextButtonInner: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
    backgroundColor: color.indigo_600, // Indigo
    justifyContent: 'center',
    alignItems: 'center',
  },

});
