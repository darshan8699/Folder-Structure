import {StyleSheet} from 'react-native';

import {colors} from '../../../theme/colors';
import {horizontalScale, verticalScale} from '../../../utils/Metrics';

export const styles = StyleSheet.create({
  fitContentContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 15,
    paddingRight: 18,
    paddingBottom: 15,
    paddingLeft: 18,
  },
  actionButton: {
    alignSelf: 'center',
    paddingHorizontal: 0,
    paddingTop: 4,
    paddingRight: 0,
    paddingBottom: 4,
    paddingLeft: 0,
  },
  small: {
    paddingTop: 12,
    paddingRight: 17,
    paddingBottom: 12,
    paddingLeft: 17,
  },
  text: {
    marginTop: 2,
  },
  center: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  borders: {
    borderWidth: 1,
    borderColor: colors.secondary,
  },
  iconLeft: {
    marginRight: 10,
  },
  iconRight: {
    paddingLeft: 10,
  },
  iconLeftAction: {
    paddingRight: 4,
  },
  iconRightAction: {
    paddingLeft: 4,
  },
  iconPlaceholder: {
    width: horizontalScale(24),
  },
  titleWithCenterIcon: {
    paddingLeft: 10,
  },
  shadow: {
    overflow: 'visible',
    shadowColor: colors.black,
    shadowOffset: {
      width: 1,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.51,
    elevation: 2,
  },
  pressed: {
    backgroundColor: colors.primary,
  },
  disabled: {
    backgroundColor: '#D6D6D6',
  },
  loadingStyle: {
    width: '100%',
  },
  buttonLoading: {
    height: verticalScale(48),
  },
  buttonLoadingSmall: {
    height: verticalScale(42),
  },
});
