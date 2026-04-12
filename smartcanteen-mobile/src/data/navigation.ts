import { appRoutes } from '../services';
import { profileScreenDataMap } from './mock-data';

export const mainTabLabels = {
  home: 'Accueil',
  reserve: 'Réserver',
  meals: 'Mes repas',
  profile: 'Profil',
} as const;

export const profileMenuItems = [
  {
    label: profileScreenDataMap.personalInfo.title,
    route: appRoutes.profile.personalInfo,
    description: profileScreenDataMap.personalInfo.description,
  },
  {
    label: profileScreenDataMap.mealPreferences.title,
    route: appRoutes.profile.mealPreferences,
    description: profileScreenDataMap.mealPreferences.description,
  },
  {
    label: profileScreenDataMap.notifications.title,
    route: appRoutes.profile.notifications,
    description: profileScreenDataMap.notifications.description,
  },
  {
    label: profileScreenDataMap.helpCenter.title,
    route: appRoutes.profile.helpCenter,
    description: profileScreenDataMap.helpCenter.description,
  },
  {
    label: profileScreenDataMap.about.title,
    route: appRoutes.profile.about,
    description: profileScreenDataMap.about.description,
  },
] as const;
