import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import AuthStack from './navigations/stack-navigation/AuthStack';
import {RouteName} from './constants/RouteName';
import {ThemeProvider} from './themeProvider/ThemeProvider';
import {accentColors, iconName, font_famliy, spacings} from './theme';

const Stack = createNativeStackNavigator();

const theme = {
  accentColors,
  iconName,
  fontFamily: font_famliy,
  spacings,
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name={RouteName.authStack}
            component={AuthStack}
            options={{headerShown: false}}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </ThemeProvider>
  );
}

export default App;
