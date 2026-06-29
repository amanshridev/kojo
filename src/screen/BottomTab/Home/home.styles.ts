import { StyleSheet } from 'react-native';
import { color } from '../../../theme/colors';

export const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: color.background,
  },
  scroll: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 35,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 19,
    fontWeight: '800',
    color: color.gray_900,
  },
  desc: {
    marginTop: 3,
    fontSize: 11,
    color: color.slate_400_lighter,
  },
  notification: {
    width: 38,
    height: 38,
    borderRadius: 14,
    backgroundColor: color.white,
    justifyContent: 'center',
    alignItems: 'center',
  },

  scoreCard: {
    marginTop: 14,
    backgroundColor: color.white,
    borderRadius: 22,
    paddingTop: 18,
    paddingBottom: 14,
    alignItems: 'center',
  },
  scoreMiddle: {
    position: 'absolute',
    top: 58,
    alignItems: 'center',
  },
  good: {
    fontSize: 11,
    color: color.slate_400_alt,
    fontWeight: '600',
  },
  score: {
    fontSize: 35,
    fontWeight: '900',
    color: color.slate_700_alt,
    lineHeight: 40,
  },
  point: {
    fontSize: 11,
    fontWeight: '800',
    color: color.green_500,
  },
  scoreBottom: {
    marginTop: -5,
    width: '88%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  range: {
    fontSize: 10,
    color: color.slate_400_alt,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateText: {
    fontSize: 10,
    color: color.slate_300,
  },

  optionCard: {
    marginTop: 14,
    backgroundColor: color.white,
    borderRadius: 22,
    paddingVertical: 15,
    paddingHorizontal: 5,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  optionItem: {
    width: '25%',
    alignItems: 'center',
  },
  optionIcon: {
    width: 48,
    height: 48,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  optionText: {
    fontSize: 10,
    color: color.slate_600_alt,
    textAlign: 'center',
    lineHeight: 12,
    fontWeight: '500',
  },

  historyTitle: {
    marginTop: 16,
    marginBottom: 16,
    fontSize: 14,
    fontWeight: '800',
    color: color.gray_900,
  },
  chartCard: {
    backgroundColor: color.white,
    borderRadius: 22,
    paddingTop: 14,
    paddingHorizontal: 14,
    paddingBottom: 18,
    marginBottom: 26,
    position: 'relative',
  },
  monthRow: {
    marginTop: -13,
    marginLeft: 32,
    paddingRight: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  monthText: {
    fontSize: 9.5,
    color: color.slate_400_lighter2,
  },
  plusBtn: {
    position: 'absolute',
    bottom: 20,
    right: 24,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: color.blue_400,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: color.blue_400,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 6,
    elevation: 8,
    marginBottom: 100
  },


});
