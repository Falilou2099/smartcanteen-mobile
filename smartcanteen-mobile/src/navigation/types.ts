import type { NavigatorScreenParams } from '@react-navigation/native';

import { appRoutes } from '../services';

export type ProfileStackParamList = {
  [appRoutes.profile.home]: undefined;
  [appRoutes.profile.personalInfo]: undefined;
  [appRoutes.profile.mealPreferences]: undefined;
  [appRoutes.profile.notifications]: undefined;
  [appRoutes.profile.helpCenter]: undefined;
  [appRoutes.profile.about]: undefined;
};

export type MainTabParamList = {
  [appRoutes.tabs.home]: undefined;
  [appRoutes.tabs.reserve]: undefined;
  [appRoutes.tabs.meals]: undefined;
  [appRoutes.tabs.profile]: NavigatorScreenParams<ProfileStackParamList> | undefined;
};
