import {Text, View} from 'react-native';
import {AuthStackScreenProps, Routes} from '../../routes/types';

export default function RegisterScreen({
  navigation,
}: AuthStackScreenProps<Routes.Register>) {
  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Register Screen</Text>
    </View>
  );
}
