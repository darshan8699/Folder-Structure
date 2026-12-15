import {Text, View} from 'react-native';
import {RootTabScreenProps, Routes} from '../../routes/types';

export default function DashBoardScreen({
  navigation,
}: RootTabScreenProps<Routes.DashBoard>) {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: 'red',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text>DashBoard Screen</Text>
    </View>
  );
}
