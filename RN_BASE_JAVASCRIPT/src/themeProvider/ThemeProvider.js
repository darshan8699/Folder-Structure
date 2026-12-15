import React from 'react';

import {
  ThemeProvider as ThemeProviderElement,
  createTheme,
} from '@rneui/themed';

import {defaultSpacings} from './config';

export const buildTheme = properties =>
  createTheme({
    ...properties,
    spacings: properties.spacings ?? defaultSpacings,
  });

export const ThemeProvider = ({...props}) => (
  <ThemeProviderElement {...props} />
);
