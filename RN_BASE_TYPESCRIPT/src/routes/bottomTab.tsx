import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import React from 'react';
import {RootTabParamList, RootTabScreenProps, Routes} from './types';
import theme from '../common/theme';
import DashBoardScreen from '../screens/DashBoard/index';
import ProfileScreen from '../screens/Profile';

const BottomTab = createBottomTabNavigator<RootTabParamList>();

export default function BottomTabNavigator() {
  return (
    <BottomTab.Navigator
      initialRouteName={Routes.DashBoard}
      screenOptions={{
        tabBarActiveTintColor: theme.yellow.dark,
        tabBarInactiveTintColor: theme.black,
        tabBarShowLabel: true,
      }}>
      <BottomTab.Screen
        name={Routes.DashBoard}
        component={DashBoardScreen}
        options={({navigation}: RootTabScreenProps<Routes.DashBoard>) => ({
          headerShown: false,
        })}
      />
      <BottomTab.Screen
        name={Routes.Profile}
        component={ProfileScreen}
        options={({navigation}: RootTabScreenProps<Routes.Profile>) => ({
          headerShown: false,
        })}
      />
    </BottomTab.Navigator>
  );
}
