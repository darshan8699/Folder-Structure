import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import HomeScreen from '../../screens/home/Home';
import {Icon} from '../../components/atoms/Icon/Icon';
import {RouteName} from '../../constants/RouteName';

const Tab = createBottomTabNavigator();

const TabNavigation = () => {
  return (
    <Tab.Navigator screenOptions={{headerShown: false}}>
      <Tab.Screen
        name={RouteName.home}
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({focused}) => (
            <Icon name={'home'} tintColor={focused ? 'primary' : 'secondary'} />
          ),
        }}
      />
      <Tab.Screen
        name={RouteName.settings}
        component={HomeScreen}
        options={{
          tabBarLabel: 'Setting',
          tabBarIcon: ({focused}) => (
            <Icon
              name={'setting'}
              tintColor={focused ? 'primary' : 'secondary'}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default TabNavigation;
