import {Text, View} from 'react-native';
import {AuthStackScreenProps, Routes} from '../../routes/types';

export default function SplashScreen({
  navigation,
}: AuthStackScreenProps<Routes.Splash>) {
  setTimeout(() => {
    navigation.navigate(Routes.Login);
  }, 2000);

  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Splash Screen</Text>
    </View>
  );
}
