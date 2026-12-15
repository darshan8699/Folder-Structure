import React from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import HomeScreen from '../../screens/home/Home';
import {RouteName} from '../../constants/RouteName';

const Drawer = createDrawerNavigator();

const DrawerNavigation = () => {
  return (
    <Drawer.Navigator screenOptions={{headerShown: false}}>
      <Drawer.Screen name={RouteName.home} component={HomeScreen} />
      <Drawer.Screen name={RouteName.settings} component={HomeScreen} />
    </Drawer.Navigator>
  );
};

export default DrawerNavigation;
