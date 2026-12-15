import React from 'react';

import {Pressable, View} from 'react-native';

import {Image, useTheme} from '@rneui/themed';
import {circleStyles, iconStyles} from './Icon.style';
import {colors} from '../../../theme';

const Icon = ({size = '16', tintColor, name}) => {
  const {theme} = useTheme();
  const color = colors[tintColor];
  const icon = theme.iconName[name];

  return (
    <Image
      source={icon}
      resizeMode={'cover'}
      style={[iconStyles[size], {tintColor: color}]}
    />
  );
};

const PressableIcon = ({onPress, ...props}) => {
  return (
    <Pressable onPress={onPress} disabled={!onPress}>
      <Icon {...props} />
    </Pressable>
  );
};

const CircleIcon = ({circleColor, borderColor, size = '56', ...props}) => {
  const backgroundColor = colors[circleColor];
  const borderCl = colors[borderColor];

  return (
    <View
      style={[
        circleStyles[size],
        {backgroundColor},
        borderColor ? {borderWidth: 1, borderColor: borderCl} : null,
      ]}>
      <Icon {...props} size={size} />
    </View>
  );
};

export {Icon, PressableIcon, CircleIcon};
