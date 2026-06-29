import { StyleSheet } from 'react-native';
import { color } from '../../../theme/colors';

export const styles = StyleSheet.create({
  title: {
    fontSize: 30,
    fontWeight: '700',
    textAlign: 'center',
    color: color.white,
    marginTop: 10,
  },
  subTitle: {
    fontSize: 14,
    color: color.gray_200,
    textAlign: 'center',
    marginTop: 10,
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: -10,
    marginBottom: 10,
  },
  optionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  forgotPassword: {
    color: color.blue_600,
    fontWeight: '600',
    fontSize: 13,
  },
  rememberMeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rememberMeText: {
    color: color.gray_500_alt,
    fontSize: 13,
    marginRight: 8,
  },
  toggleBackground: {
    width: 32,
    height: 18,
    borderRadius: 10,
    backgroundColor: color.gray_850,
    justifyContent: 'center',
    padding: 2,
  },
  toggleBackgroundActive: {
    backgroundColor: color.blue_600,
  },
  toggleCircle: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: color.white,
  },
  toggleCircleActive: {
    alignSelf: 'flex-end',
  },
  orText: {
    color: color.slate_700,
    textAlign: 'center',
    marginVertical: 20,
    fontSize: 16,
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: color.slate_800,
    borderRadius: 12,
    height: 50,
    borderWidth: 1,
    borderColor: "#2A3150"
  },
  googleButtonText: {
    color: color.googleBlue,
    fontSize: 18,
    fontWeight: 'bold',
    marginRight: 10,
  },
  googleButtonLabel: {
    color: color.white,
    fontSize: 16,
    fontWeight: '600',
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 40,
    marginBottom: 30,
  },
  footerText: {
    color: color.orange_50,
    fontSize: 14,
  },
  footerLink: {
    color: color.blue_600,
    fontSize: 14,
    fontWeight: '600',
  },
});
