import React from 'react';
import {View} from 'react-native';
import {Text} from '../../components/atoms/Text';
import {Header} from '../../components/organisms/Header/Header';
import {style} from './Home.style';

const HomeScreen = () => {
  return (
    <>
      <Header />
      <View style={style.subconatiner}>
        <Text size={'title2'} weight="bold">
          Home Screen
        </Text>
      </View>
    </>
  );
};

export default HomeScreen;
