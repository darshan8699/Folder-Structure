import React from 'react';
import {Header as BaseHeader, Icon} from '@rneui/themed';
import {TouchableOpacity, View} from 'react-native';
import styles from './Header.style';
import {colors} from '../../../theme';
import {useNavigation} from '@react-navigation/native';

export const Header = () => {
  const navigation = useNavigation();
  return (
    <BaseHeader
      leftComponent={
        <TouchableOpacity
          onPress={() => {
            navigation?.openDrawer
              ? navigation?.openDrawer()
              : navigation.goBack();
          }}>
          <Icon
            name={navigation?.openDrawer ? 'menu' : 'chevron-left'}
            color="white"
          />
        </TouchableOpacity>
      }
      rightComponent={
        <View style={styles.headerRight}>
          <TouchableOpacity onPress={() => {}}>
            <Icon name="description" color="white" />
          </TouchableOpacity>
          <TouchableOpacity style={{marginLeft: 10}} onPress={() => {}}>
            <Icon type="antdesign" name="rocket1" color="white" />
          </TouchableOpacity>
        </View>
      }
      backgroundColor={colors.primary}
      centerComponent={{text: 'Header', style: styles.heading}}
    />
  );
};
