import React from 'react';
import {View} from 'react-native';
import {Icon} from '../../components/atoms/Icon';
import {Spacer} from '../../components/atoms/Spacer/Spacer';
import {Text} from '../../components/atoms/Text';
import {Button} from '../../components/molecules/Button';

import {RouteName} from '../../constants/RouteName';
import {colors} from '../../theme';
import {styles} from './Login.style';

const LoginScreen = ({navigation}) => {
  return (
    <View style={styles.main}>
      <Icon name={'home'} tintColor="primary" size="24" />
      <Spacer vertical="12" />
      <Text size={'title2'} weight="bold">
        This is test
      </Text>
      <Spacer vertical="12" />
      <Button
        titleWeight="bold"
        title={'Home Tab'}
        contentColor={colors.white}
        onPress={() => {
          navigation.navigate(RouteName.homeTab);
        }}
      />
      <Spacer vertical="12" />
      <Button
        titleWeight="regular"
        title={'Home Drawer'}
        contentColor={colors.white}
        onPress={() => {
          navigation.navigate(RouteName.homeDrawer);
        }}
      />
    </View>
  );
};

export default LoginScreen;
