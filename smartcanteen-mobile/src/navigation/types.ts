import type { NavigatorScreenParams } from '@react-navigation/native';

import { appRoutes } from '../services';
import type { MealFilterCategory } from '../types/domain';

export type AuthStackParamList = {
  [appRoutes.auth.login]: undefined;
};

export type ProfileStackParamList = {
  [appRoutes.profile.home]: undefined;
  [appRoutes.profile.allergensAndDiets]: undefined;
  [appRoutes.profile.notifications]: undefined;
  [appRoutes.profile.payment]: undefined;
  [appRoutes.profile.helpFaq]: undefined;
  [appRoutes.profile.termsOfUse]: undefined;
};

export type MainTabParamList = {
  [appRoutes.tabs.home]: undefined;
  [appRoutes.tabs.reserve]: undefined;
  [appRoutes.tabs.meals]:
    | {
        revealFilter?: MealFilterCategory;
        revealToken?: string;
      }
    | undefined;
  [appRoutes.tabs.profile]: NavigatorScreenParams<ProfileStackParamList> | undefined;
};
