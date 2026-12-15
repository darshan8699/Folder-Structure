import {Text, View} from 'react-native';
import {RootTabScreenProps, Routes} from '../../routes/types';

export default function ProfileScreen({
  navigation,
}: RootTabScreenProps<Routes.Profile>) {
  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <Text>Profile Screen</Text>
    </View>
  );
}
