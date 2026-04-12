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
  {
    label: 'Notifications',
    route: appRoutes.profile.notifications,
    description: 'Réglages des alertes pour les réservations et les repas.',
  },
  {
    label: 'Aide et support',
    route: appRoutes.profile.helpCenter,
    description: 'Accès rapide aux réponses et au support.',
  },
  {
    label: 'À propos',
    route: appRoutes.profile.about,
    description: "Informations produit et version de l'application.",
  },
] as const;
