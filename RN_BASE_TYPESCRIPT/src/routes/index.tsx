import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useState} from 'react';
import {emitter, GlobalState} from '../common/GlobalState';
import AuthNavigator from './authentication';
import BottomTabNavigator from './bottomTab';
import {RootStackParamList, Routes} from './types';

export default function Navigation() {
  const [isAuthenticated, setIsAuthenticated] = useState(
    GlobalState.isAuthenticated,
  );
  emitter.on('is-authenticated', setIsAuthenticated);

  let Navigator = RootNavigator;
  if (!isAuthenticated) Navigator = AuthNavigator;

  return <NavigationContainer>{<Navigator />}</NavigationContainer>;
}

const Stack = createNativeStackNavigator<RootStackParamList>();

function RootNavigator() {
  return (
    <Stack.Navigator initialRouteName={Routes.Root}>
      <Stack.Screen
        name={Routes.Root}
        component={BottomTabNavigator}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  );
}
