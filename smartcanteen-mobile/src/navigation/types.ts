import type { NavigatorScreenParams } from '@react-navigation/native';

export type ProfileStackParamList = {
  ProfileHome: undefined;
  PersonalInfo: undefined;
  MealPreferences: undefined;
  Notifications: undefined;
  HelpCenter: undefined;
  About: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Reserve: undefined;
  Meals: undefined;
  Profile: NavigatorScreenParams<ProfileStackParamList> | undefined;
};
