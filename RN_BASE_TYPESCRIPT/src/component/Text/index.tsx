import React from 'react';
import {CustomText as Style} from './styles';

interface CustomTextProps {
  title: string | number | undefined;
  paddingHorizontal?: string;
  paddingVertical?: string;
  marginStart?: string;
  marginEnd?: string;
  marginTop?: string;
  marginBottom?: string;
  backgroundColor?: string;
  textColor?: string;
  fontSize?: string;
  fontFamily?: string;
  numberOfLines?: number;
  ellipsizeMode?: string;
  textAlign?: string;
  fontWeight?: string;
  onPress?: () => void;
  height?: string;
  textUnderLine?: string;
  onTextLayout?: () => void;
}

const Text = Style.Text;

const CustomText = (props: CustomTextProps) => {
  return (
    <Text
      onPress={props.onPress}
      onTextLayout={props.onTextLayout}
      numberOfLines={props.numberOfLines}
      ellipsizeMode={props.ellipsizeMode}
      paddingHorizontal={props.paddingHorizontal}
      paddingVertical={props.paddingVertical}
      marginStart={props.marginStart}
      marginEnd={props.marginEnd}
      marginTop={props.marginTop}
      marginBottom={props.marginBottom}
      backgroundColor={props.backgroundColor}
      textColor={props.textColor}
      fontSize={props.fontSize}
      fontFamily={props.fontFamily}
      textAlign={props.textAlign}
      fontWeight={props.fontWeight}
      height={props.height}
      textUnderLine={props.textUnderLine}>
      {props.title}
    </Text>
  );
};

export default CustomText;
