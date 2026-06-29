import { StyleSheet } from 'react-native';
import { color } from '../../../theme/colors';

export const styles = StyleSheet.create({


  safeArea: {
    flex: 1,
    backgroundColor: color.blue_50,
    alignItems: 'center',
  },
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: color.white,
    borderTopLeftRadius: 28,
    borderTopEndRadius: 28,
  },
  header: {
    height: 58,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: color.blue_50,
  },
  iconBtn: {
    width: 31,
    height: 31,
    borderRadius: 10,
    backgroundColor: color.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: color.slate_800_alt,
  },
  searchBox: {
    marginTop: 14,
    marginHorizontal: 18,
    height: 50,
    borderRadius: 21,
    backgroundColor: color.white,
    borderWidth: 1,
    borderColor: color.slate_50_alt,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    shadowColor: color.slate_200,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 8,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    fontSize: 11,
    color: color.gray_900,
    paddingVertical: 0,
  },
  listContent: {
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 110,

  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 7,
  },
  dateTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: color.gray_800,
  },
  dateText: {
    fontSize: 9,
    color: color.gray_400,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 15,
    borderRadius: 20,
    marginBottom: 10,
    marginRight: 18,
    borderWidth: 1,
    borderColor: color.gray_200_alt,

  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: color.slate_50,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  messageInfo: {
    flex: 1,
    paddingRight: 6,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
  },
  name: {
    flex: 1,
    fontSize: 12.3,
    fontWeight: '700',
    color: color.gray_800,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginLeft: 6,
  },
  message: {
    fontSize: 10.2,
    lineHeight: 14,
    color: color.slate_400_lighter3,
  },
  time: {
    fontSize: 9.5,
    color: color.slate_400_lighter3,
    marginTop: 27,
  },
  bottomButtonWrap: {
    position: 'absolute',
    left: 18,
    right: 18,
    bottom: 100,
  },
  chatButton: {
    height: 51,
    borderRadius: 14,
    backgroundColor: color.blue_500_light2,
    alignItems: 'center',
    justifyContent: 'center',

  },
  chatButtonText: {
    color: color.white,
    fontSize: 14,
    fontWeight: '700',
  },

});
