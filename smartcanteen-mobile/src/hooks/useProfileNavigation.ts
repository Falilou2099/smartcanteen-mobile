import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { ProfileStackParamList } from '../types/navigation';

type ProfileNavigation = NativeStackNavigationProp<ProfileStackParamList>;
type ProfileRouteName = keyof ProfileStackParamList;

export function useProfileNavigation() {
  const navigation = useNavigation<ProfileNavigation>();

  return {
    openProfileRoute(route: ProfileRouteName) {
      navigation.navigate(route);
    },
  };
}
