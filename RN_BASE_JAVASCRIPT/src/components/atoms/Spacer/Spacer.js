import React from 'react';

import {View} from 'react-native';

import {useTheme} from '@rneui/themed';

export const Spacer = ({flex, vertical = '0', horizontal = '0'}) => {
  const {theme} = useTheme();

  return (
    <View
      style={{
        flex: flex,
        height: theme.spacings[vertical],
        width: theme.spacings[horizontal],
      }}
    />
  );
};
