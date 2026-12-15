import {TouchableOpacity, View} from 'react-native';
import {setIsAuthenticated} from '../../common/GlobalState';
import CustomText from '../../component/Text';
import {AuthStackScreenProps, Routes} from '../../routes/types';

export default function LoginScreen({
  navigation,
}: AuthStackScreenProps<Routes.Login>) {
  const onLogin = () => {
    setIsAuthenticated(true, true);
  };
  return (
    <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}>
      <TouchableOpacity onPress={onLogin}>
        <CustomText title={"Login Screen"}/>
      </TouchableOpacity>
    </View>
  );
}
