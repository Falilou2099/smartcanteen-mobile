import { appRoutes } from '../services';
import { profileScreenDataMap } from './mock-data';

export const mainTabLabels = {
  home: 'Accueil',
  reserve: 'Réserver',
  meals: 'Mes repas',
  profile: 'Profil',
} as const;

export const profileMenuSections = [
  {
    id: 'preferences',
    items: [
      {
        key: 'allergensAndDiets',
        label: profileScreenDataMap.allergensAndDiets.title,
        route: appRoutes.profile.allergensAndDiets,
        description: profileScreenDataMap.allergensAndDiets.description,
        badge: 'Sans gluten',
        glyph: '●',
        tone: 'amber',
      },
      {
        key: 'notifications',
        label: profileScreenDataMap.notifications.title,
        route: appRoutes.profile.notifications,
        description: profileScreenDataMap.notifications.description,
        glyph: '◌',
        tone: 'blue',
      },
      {
        key: 'payment',
        label: profileScreenDataMap.payment.title,
        route: appRoutes.profile.payment,
        description: profileScreenDataMap.payment.description,
        glyph: '■',
        tone: 'brand',
      },
    ],
  },
  {
    id: 'support',
    items: [
      {
        key: 'helpFaq',
        label: profileScreenDataMap.helpFaq.title,
        route: appRoutes.profile.helpFaq,
        description: profileScreenDataMap.helpFaq.description,
        glyph: '?',
        tone: 'slate',
      },
      {
        key: 'termsOfUse',
        label: profileScreenDataMap.termsOfUse.title,
        route: appRoutes.profile.termsOfUse,
        description: profileScreenDataMap.termsOfUse.description,
        glyph: '≡',
        tone: 'slate',
      },
    ],
  },
] as const;

export const profileRouteTitles = {
  [appRoutes.profile.home]: 'Profil',
  [appRoutes.profile.allergensAndDiets]: profileScreenDataMap.allergensAndDiets.title,
  [appRoutes.profile.notifications]: profileScreenDataMap.notifications.title,
  [appRoutes.profile.payment]: profileScreenDataMap.payment.title,
  [appRoutes.profile.helpFaq]: profileScreenDataMap.helpFaq.title,
  [appRoutes.profile.termsOfUse]: profileScreenDataMap.termsOfUse.title,
} as const;
