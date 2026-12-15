import {scaleFont} from './mixins';

// FONT FAMILY
export const font_famliy = {
  regular: 'OpenSans-Regular',
  bold: 'OpenSans-Bold',
};

// FONT WEIGHT
export const font_weight = {
  regular: 'normal',
  FW100: '100',
  FW200: '200',
  FW300: '300',
  FW400: '400',
  FW500: '500',
  FW600: '600',
  FW700: '700',
  bold: 'bold',
};

// FONT SIZE
export const font_size = {
  F16: scaleFont(16),
  F14: scaleFont(14),
  F12: scaleFont(12),
};

// LINE HEIGHT
export const line_height = {
  LH24: scaleFont(24),
  LH20: scaleFont(20),
  LH16: scaleFont(16),
};

// FONT STYLE
export const font_regular = {
  fontFamily: font_famliy.regular,
  fontWeight: font_weight.regular,
};

export const font_bold = {
  fontFamily: font_famliy.bold,
  fontWeight: font_weight.bold,
};
