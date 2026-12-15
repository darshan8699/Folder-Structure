import React from 'react';

import {
  Text as TextElement,
  TextProps as TextElementProps,
  useTheme,
} from '@rneui/themed';

import {styles} from './Text.style';
import {useGetColor} from '../../../utils/colors';

const Text = ({
  size,
  weight = 'regular',
  color = 'black',
  textAlign,
  width,
  paddingHorizontal,
  ...props
}) => {
  const {theme} = useTheme();
  const fontFamily = theme?.fontFamily?.[weight];
  const textColor = useGetColor(color);

  return (
    <TextElement
      style={[
        styles[size],
        {fontFamily, color: textColor, textAlign, width, paddingHorizontal},
      ]}
      {...props}
    />
  );
};

export {Text};
