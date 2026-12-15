import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {AuthStackParamList, Routes} from './types';
import SplashScreen from '../screens/Splash/index';
import LoginScreen from '../screens/Login/index';
import RegisterScreen from '../screens/Register';

const AuthenticationStack = createNativeStackNavigator<AuthStackParamList>();

export default function AuthNavigator() {
  return (
    <AuthenticationStack.Navigator>
      <AuthenticationStack.Screen
        name={Routes.Splash}
        component={SplashScreen}
        options={{headerShown: false}}
      />
      <AuthenticationStack.Screen
        name={Routes.Login}
        component={LoginScreen}
        options={{headerShown: false}}
      />

      <AuthenticationStack.Screen
        name={Routes.Register}
        component={RegisterScreen}
        options={{headerShown: false}}
      />
    </AuthenticationStack.Navigator>
  );
}
