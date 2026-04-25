import { useAppContext } from '../context';
import { AuthNavigator } from './AuthNavigator';
import { MainTabsNavigator } from './MainTabsNavigator';

export function AppNavigator() {
  const { authState } = useAppContext();

  return authState.status === 'success' ? <MainTabsNavigator /> : <AuthNavigator />;
}
