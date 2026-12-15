import {StyleSheet} from 'react-native';
import {moderateScale} from '../../../utils/Metrics';

export const iconStyles = StyleSheet.create({
  ['10']: {width: moderateScale(10), height: moderateScale(10)},
  ['16']: {width: moderateScale(16), height: moderateScale(16)},
  ['24']: {width: moderateScale(24), height: moderateScale(24)},
  ['56']: {width: moderateScale(56), height: moderateScale(56)},
});

export const circleStyles = StyleSheet.create({
  ['16']: {padding: moderateScale(4), borderRadius: moderateScale(20)},
  ['24']: {padding: moderateScale(8), borderRadius: moderateScale(32)},
  ['56']: {padding: moderateScale(12), borderRadius: moderateScale(68)},
});
