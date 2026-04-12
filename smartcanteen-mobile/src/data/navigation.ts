import { appRoutes } from '../services';

export const mainTabLabels = {
  home: 'Accueil',
  reserve: 'Réserver',
  meals: 'Mes repas',
  profile: 'Profil',
} as const;

export const profileMenuItems = [
  {
    label: 'Informations personnelles',
    route: appRoutes.profile.personalInfo,
    description: 'Détails du compte, de l\'identité et des coordonnées.',
  },
  {
    label: 'Préférences de repas',
    route: appRoutes.profile.mealPreferences,
    description: 'Gestion des régimes, allergies et préférences.',
  },
] as const;
