import { StyleSheet } from 'react-native';
import { color } from '../../../theme/colors';

export const styles = StyleSheet.create({

  safe: {
    flex: 1,
    backgroundColor: color.blue_50_alt,
  },

  header: {
    height: 78,
    backgroundColor: color.blue_50_alt,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
  },

  navBtn: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: color.white,
    justifyContent: 'center',
    alignItems: 'center',
  },

  headerTitle: {
    flex: 1,
    marginLeft: 22,
    fontSize: 18,
    fontWeight: '700',
    color: color.gray_950,
  },

  card: {
    flex: 1,
    backgroundColor: color.white,
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
  },

  cardContent: {
    paddingTop: 24,
    paddingHorizontal: 18,
    paddingBottom: 30,
  },

  avatarOuter: {
    width: 112,
    height: 112,
    borderRadius: 56,
    borderWidth: 3,
    borderColor: color.blue_500_light3,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    backgroundColor: color.gray_250,
  },

  avatar: {
    width: 106,
    height: 106,
    borderRadius: 53,
    resizeMode: 'cover',
  },

  name: {
    marginTop: 9,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '700',
    color: color.gray_950,
  },

  infoArea: {
    marginTop: 25,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 11,
  },

  iconBox: {
    width: 45,
    height: 45,
    borderRadius: 22,
    backgroundColor: color.blue_50,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 13,
  },

  label: {
    fontSize: 12,
    fontWeight: '600',
    color: color.gray_800_alt,
  },

  value: {
    fontSize: 11,
    color: color.gray,
    marginTop: 3,
  },

  section: {
    fontSize: 13,
    fontWeight: '700',
    color: color.gray_950,
    marginTop: 7,
    marginBottom: 10,
  },

  settingRow: {
    height: 55,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },

  switch: {
    transform: [{ scaleX: 0.72 }, { scaleY: 0.72 }],
  },

});
