import React, {useState} from 'react';

import {View} from 'react-native';

import {Theme, useTheme} from '@rneui/themed';
import {Button as RNButton} from '@rneui/base';

import {useGetColor} from '../../../utils/colors';
import {Icon} from '../../atoms/Icon';
import {Text} from '../../atoms/Text';

import {styles} from './Button.style';

const defaultContentColors = {
  Primary: 'offWhite',
  Secondary: 'black',
  Tertiary: 'red',
  Float: 'offWhite',
  Action: 'grey800',
};

const defaultBgColors = {
  Primary: 'red',
  Secondary: 'white',
  Tertiary: 'white',
  Float: 'floatButton',
  Action: 'white',
};

const defaultPressedColors = {
  Primary: 'buttonActive',
  Secondary: 'grey300',
  Tertiary: 'grey100',
  Float: 'floatActive',
  Action: 'transparent',
};

const defaultDisabledBgColors = {
  Primary: 'grey300',
  Secondary: 'grey100',
  Tertiary: 'transparent',
  Float: 'grey300',
  Action: 'transparent',
};

const disabledContentColors = {
  Primary: 'white',
  Secondary: 'grey400',
  Tertiary: 'grey400',
  Float: 'offWhite',
  Action: 'grey800',
};

const buttonTypes = {
  Primary: 'solid',
  Secondary: 'solid',
  Tertiary: 'clear',
  Float: 'solid',
  Action: 'clear',
};

export const Button = ({
  type,
  title,
  titleSize,
  titleWeight,
  backgroundColor,
  borderColor,
  contentColor,
  small = false,
  disabled = false,
  fullWidth = false,
  centerIcon,
  leftIcon,
  rightIcon,
  pressedColor,
  iconSize,
  isLoading = false,
  onPress,
}) => {
  const {theme} = useTheme();
  const [isPressed, setIsPressed] = useState(false);
  const finalContentColorDisabled = useGetColor(disabledContentColors[type]);
  const finalContentColorDefault = useGetColor(
    contentColor || defaultContentColors[type],
  );
  const defaultContentColor = useGetColor(defaultContentColors[type]);
  const finalContentColor = disabled
    ? finalContentColorDisabled
    : finalContentColorDefault
    ? finalContentColorDefault
    : defaultContentColor;

  const onPressInHandler = () => setIsPressed(true);
  const onPressOutHandler = () => setIsPressed(false);
  const realBackgroundColor = useGetColor(
    backgroundColor || defaultBgColors[type],
  );
  const realBorderColor = useGetColor(borderColor || 'grey300');
  const realPressedColor = useGetColor(pressedColor || 'grey500');
  const realDefaultPressedColor = useGetColor(defaultPressedColors[type]);
  const realDefaultDisabledColor = useGetColor(defaultDisabledBgColors[type]);

  // todo: HACK to show a loading state, remove after release 16 nov 2022
  if (isLoading) {
    return (
      <RNButton
        type={buttonTypes[type]}
        color={realBackgroundColor}
        radius="40"
        loading={isLoading}
        disabled={disabled}
        containerStyle={[
          !fullWidth ? styles.fitContentContainer : null,
          type === 'Float' ? styles.shadow : null,
          // eslint-disable-next-line react-native/no-inline-styles
          {alignItems: 'center'},
        ]}
        loadingStyle={styles.loadingStyle}
        loadingProps={{
          size: 'small',
          color: 'white',
        }}
        buttonStyle={[
          small ? styles.buttonLoadingSmall : styles.buttonLoading,
          styles.button,
          small && styles.small,
          type === 'Action' && styles.actionButton,
          type === 'Secondary' && styles.borders,
        ]}
      />
    );
  }

  return (
    <RNButton
      type={buttonTypes[type]}
      color={realBackgroundColor}
      radius="40"
      loading={isLoading}
      disabled={disabled}
      containerStyle={[
        !fullWidth ? styles.fitContentContainer : null,
        type === 'Float' ? styles.shadow : null,
      ]}
      buttonStyle={[
        styles.button,
        small && styles.small,
        type === 'Action' && styles.actionButton,
        type === 'Secondary' && styles.borders,
        !leftIcon && !rightIcon && styles.center,
        isPressed
          ? pressedColor
            ? {backgroundColor: realPressedColor}
            : theme && theme.accentColors
            ? {backgroundColor: realDefaultPressedColor}
            : styles.pressed
          : null,
        borderColor ? {borderColor: realBorderColor} : null,
      ]}
      disabledStyle={
        theme && theme.accentColors
          ? {backgroundColor: realDefaultDisabledColor}
          : styles.disabled
      }
      onPress={onPress}
      onPressIn={onPressInHandler}
      onPressOut={onPressOutHandler}>
      {type !== 'Float' && (leftIcon || rightIcon) && (
        <View
          pointerEvents={'none'}
          style={
            leftIcon
              ? type === 'Action'
                ? styles.iconLeftAction
                : styles.iconLeft
              : type !== 'Action'
              ? styles.iconPlaceholder
              : null
          }>
          {leftIcon && (
            <Icon
              tintColor={finalContentColor}
              size={
                iconSize ? iconSize : small || type === 'Action' ? '16' : '24'
              }
              name={leftIcon}
            />
          )}
        </View>
      )}
      <View style={styles.center} pointerEvents={'none'}>
        {centerIcon && (
          <Icon
            tintColor={finalContentColor}
            size={iconSize ? iconSize : small ? '16' : '24'}
            name={centerIcon}
          />
        )}
        {title && (
          <View
            style={[
              type !== 'Action' && styles.text,
              centerIcon ? styles.titleWithCenterIcon : null,
            ]}>
            <Text
              size={
                titleSize
                  ? titleSize
                  : type === 'Action'
                  ? 'footnote'
                  : small
                  ? 'callout'
                  : 'buttonLabel'
              }
              textAlign="center"
              weight={titleWeight ?? 'semibold'}
              color={finalContentColor}>
              {title}
            </Text>
          </View>
        )}
      </View>
      {type !== 'Float' && (leftIcon || rightIcon) && (
        <View
          pointerEvents={'none'}
          style={
            rightIcon
              ? type === 'Action'
                ? styles.iconRightAction
                : styles.iconRight
              : type !== 'Action'
              ? styles.iconPlaceholder
              : null
          }>
          {rightIcon && (
            <Icon
              tintColor={finalContentColor}
              size={
                iconSize ? iconSize : small || type === 'Action' ? '16' : '24'
              }
              name={rightIcon}
            />
          )}
        </View>
      )}
    </RNButton>
  );
};
