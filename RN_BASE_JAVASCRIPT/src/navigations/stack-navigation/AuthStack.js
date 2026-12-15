import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import LoginScreen from '../../screens/login/Login';
import {RouteName} from '../../constants/RouteName';
import TabNavigation from '../tab-navigation/TabNavigation';
import DrawerNavigation from '../drawer-navigation/DrawerNavigation';

const Stack = createNativeStackNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name={RouteName.login} component={LoginScreen} />
      <Stack.Screen
        name={RouteName.homeTab}
        component={TabNavigation}
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name={RouteName.homeDrawer}
        component={DrawerNavigation}
        options={{
          headerShown: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default AuthStack;
