import styled from 'styled-components/native';
import {FontFamily} from '../../common/AssetUtils';
import theme from '../../common/theme';

export namespace CustomText {
  export interface TextProps {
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
    textAlign?: string;
    fontWeight?: string;
    height?: string;
    textUnderLine?: string;
  }

  export const Text = styled.Text<TextProps>`
    padding-vertical: ${props => props.paddingVertical || '0'}px;
    padding-horizontal: ${props => props.paddingHorizontal || '0'}px;
    margin-top: ${props => props.marginTop || '0'}px;
    margin-bottom: ${props => props.marginBottom || '0'}px;
    margin-start: ${props => props.marginStart || '0'}px;
    margin-end: ${props => props.marginEnd || '0'}px;
    background-color: ${props => props.backgroundColor || null};
    color: ${props => props.textColor || theme.black};
    font-size: ${props => props.fontSize || '16'}px;
    font-family: ${props => props.fontFamily || FontFamily.RoobertRegular};
    text-align: ${props => props.textAlign || 'left'};
    font-weight: ${props => props.fontWeight || 'normal'};
    height: ${props => props.height || 'auto'};
    text-decoration-line: ${props => props.textUnderLine || 'none'};
  `;
}
