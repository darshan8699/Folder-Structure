import {useTheme} from '@rneui/themed-edge';

const isAccentColor = (container, color) => {
  return !!getProperty(container, color);
};

function getProperty(obj, key) {
  return obj[key];
}

export const useGetColor = color => {
  const {
    theme: {accentColors},
  } = useTheme();

  if (!color) {
    return undefined;
  }

  if (isAccentColor(accentColors, color)) {
    return accentColors[color];
  }
  return color;
};
