import { StyleSheet, Platform } from 'react-native';
import { color } from '../../../theme/colors';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.white,
  },
  keyboardAvoid: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 18,
    paddingTop: 28,
    paddingBottom: 18,
  },
  header: {
    alignItems: 'center',
    marginTop: 50,
    marginBottom: 18,
  },
  logo: {
    width: 163,
    height: 120,
    resizeMode: 'contain',
  },
  tagline: {
    fontSize: 20,
    color: color.blue_500_light,
    fontWeight: '400',
    marginTop: -4,
  },
  formContainer: {
    flex: 1,
    marginTop: 32
  },
  inputGroup: {
    marginBottom: 10,
  },
  label: {
    fontSize: 13,
    fontWeight: '400',
    color: color.gray_900_light,
    marginBottom: 5,
  },
  required: {
    color: color.red_600,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: color.slate_100_lighter,
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 13,
    color: color.slate_800_alt,
    backgroundColor: color.white,
  },
  phoneInputContainer: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: color.slate_100_alt,
    borderRadius: 11,
    backgroundColor: color.white,
    overflow: 'hidden',
  },
  countryPickerWrap: {
    paddingHorizontal: 8,
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRightWidth: 1,
    borderRightColor: color.slate_100_alt,
  },
  callingCodeText: {
    fontSize: 13,
    color: color.slate_800_alt,
    marginLeft: 4,
    marginRight: 2,
    fontWeight: '500',
  },
  phoneInput: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 12,
    fontSize: 12,
    color: color.slate_800_alt,
  },
  biometricContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    marginBottom: 22,
  },
  shieldIcon: {
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 7,
  },
  biometricText: {
    fontSize: 11,
    color: color.gray_500,
    fontWeight: '400',
  },
  loginButton: {
    height: 44,
    backgroundColor: color.blue_400_alt,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 9,
  },
  loginButtonText: {
    color: color.white,
    fontSize: 14,
    fontWeight: '600',
  },
  keepLoggedInContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 8
  },
  keepLoggedInText: {
    fontSize: 11,
    color: color.gray_500,
    fontWeight: '400',
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 'auto',
    paddingBottom: 2,
  },
  footerText: {
    color: color.gray_450,
    fontSize: 15,
  },
  footerLink: {
    color: color.blue_500,
    fontSize: 15,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: color.white,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    height: '85%',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: Platform.OS === 'ios' ? 40 : 24,
    shadowColor: color.black,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    color: color.slate_900,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: color.slate_50_lightest,
    borderWidth: 1,
    borderColor: color.slate_100,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
    marginBottom: 20,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: color.slate_800_alt,
    height: '100%',
  },
  countryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  flagIconWrap: {
    width: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  listItemFlagEmoji: {
    fontSize: 22,
  },
  selectedFlagEmoji: {
    fontSize: 20,
  },
  countryName: {
    flex: 1,
    fontSize: 16,
    color: color.slate_600,
    marginLeft: 14,
    fontWeight: '500',
  },
  countryDialCode: {
    fontSize: 15,
    color: color.slate_500,
    fontWeight: '600',
  },
  countrySeparator: {
    height: 1,
    backgroundColor: color.slate_50_light,
  },
});
