export const appRoutes = {
  tabs: {
    home: 'Home',
    reserve: 'Reserve',
    meals: 'Meals',
    profile: 'Profile',
  },
  profile: {
    home: 'ProfileHome',
    personalInfo: 'PersonalInfo',
    mealPreferences: 'MealPreferences',
    notifications: 'Notifications',
    helpCenter: 'HelpCenter',
    about: 'About',
  },
} as const;

export type ProfileRouteName = (typeof appRoutes.profile)[keyof typeof appRoutes.profile];
export type MainTabRouteName = (typeof appRoutes.tabs)[keyof typeof appRoutes.tabs];
