import type {
  AppScenarioFlags,
  FAQItem,
  HomeSummary,
  ImpactStat,
  InfoBanner,
  LegalSection,
  MealFilter,
  MealOption,
  NotificationSetting,
  PaymentMethod,
  ProfileScreenData,
  ProfileScreenKey,
  Reservation,
  ReservationDay,
  ReservationOptionsData,
  ReservationSlot,
  ReservationStatus,
  UserProfile,
} from '../types';

const profileStats = [
  { id: 'meals-this-month', value: '47', label: 'Repas ce mois' },
  { id: 'attendance', value: '96%', label: 'Présence' },
  { id: 'meals-saved', value: '12', label: 'Repas sauvés' },
] as const;

export const reservationDays: ReservationDay[] = [
  {
    id: 'day-2026-04-13',
    isoDate: '2026-04-13',
    weekdayLabel: 'Lundi',
    shortWeekdayLabel: 'Lun',
    dayOfMonth: 13,
    monthLabel: 'Avr',
    availabilityLabel: '68 places',
    isTomorrow: true,
  },
  {
    id: 'day-2026-04-14',
    isoDate: '2026-04-14',
    weekdayLabel: 'Mardi',
    shortWeekdayLabel: 'Mar',
    dayOfMonth: 14,
    monthLabel: 'Avr',
    availabilityLabel: '42 places',
  },
  {
    id: 'day-2026-04-15',
    isoDate: '2026-04-15',
    weekdayLabel: 'Mercredi',
    shortWeekdayLabel: 'Mer',
    dayOfMonth: 15,
    monthLabel: 'Avr',
    availabilityLabel: '11 places',
  },
  {
    id: 'day-2026-04-11',
    isoDate: '2026-04-11',
    weekdayLabel: 'Samedi',
    shortWeekdayLabel: 'Sam',
    dayOfMonth: 11,
    monthLabel: 'Avr',
    availabilityLabel: 'Archive',
  },
];

export const reservationSlots: ReservationSlot[] = [
  {
    id: 'slot-12-00',
    label: '12h00',
    startsAt: '12:00',
    endsAt: '12:20',
    remainingMeals: 18,
    availabilityText: 'Service fluide',
  },
  {
    id: 'slot-12-30',
    label: '12h30',
    startsAt: '12:30',
    endsAt: '12:50',
    remainingMeals: 7,
    availabilityText: 'Peu de créneaux',
    lowAvailability: true,
  },
  {
    id: 'slot-13-00',
    label: '13h00',
    startsAt: '13:00',
    endsAt: '13:20',
    remainingMeals: 22,
    availabilityText: 'Créneau conseillé',
  },
];

export const mealOptions: MealOption[] = [
  {
    id: 'meal-green-bowl',
    name: 'Green bowl protéiné',
    description: 'Quinoa, légumes rôtis, houmous citronné et graines croquantes.',
    emoji: '🥗',
    caloriesLabel: '560 kcal',
    priceLabel: '6,90 EUR',
    tags: [
      { id: 'veg', label: 'Végétarien', tone: 'success' },
      { id: 'protein', label: 'Protéiné', tone: 'info' },
    ],
  },
  {
    id: 'meal-salmon-box',
    name: 'Saumon teriyaki',
    description: 'Riz complet, saumon laqué, edamame et salade de chou.',
    emoji: '🍱',
    caloriesLabel: '640 kcal',
    priceLabel: '8,20 EUR',
    tags: [
      { id: 'fish', label: 'Poisson', tone: 'info' },
      { id: 'popular', label: 'Populaire', tone: 'warning' },
    ],
  },
  {
    id: 'meal-pasta-pesto',
    name: 'Penne pesto verde',
    description: 'Penne artisanales, pesto basilic, parmesan et tomates confites.',
    emoji: '🍝',
    caloriesLabel: '610 kcal',
    priceLabel: '7,30 EUR',
    tags: [
      { id: 'veg', label: 'Végétarien', tone: 'success' },
      { id: 'comfort', label: 'Confort', tone: 'neutral' },
    ],
  },
];

export const notificationSettings: NotificationSetting[] = [
  {
    id: 'notif-reservation-open',
    title: 'Ouverture des réservations',
    description: 'Prévenir dès que les prochains créneaux sont disponibles.',
    enabled: true,
    channel: 'push',
  },
  {
    id: 'notif-pickup-reminder',
    title: 'Rappel avant retrait',
    description: 'Envoyer un rappel 20 minutes avant votre passage.',
    enabled: true,
    channel: 'push',
  },
  {
    id: 'notif-weekly-digest',
    title: 'Récapitulatif hebdomadaire',
    description: 'Partager vos économies et impacts chaque vendredi.',
    enabled: false,
    channel: 'email',
  },
];

export const paymentMethods: PaymentMethod[] = [
  {
    id: 'payment-cb-1',
    brand: 'Visa',
    last4: '0428',
    label: 'Carte entreprise',
    expiresLabel: 'Expire 09/28',
    isPrimary: true,
    status: 'configured',
  },
  {
    id: 'payment-badge-1',
    brand: 'Badge',
    last4: '3021',
    label: 'Badge cantine',
    expiresLabel: 'Activé au bureau',
    isPrimary: false,
    status: 'configured',
  },
];

export const faqItems: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Puis-je modifier une réservation après validation ?',
    answer:
      'Pas dans cette maquette. Le prochain écran pourra proposer une annulation puis une nouvelle réservation.',
  },
  {
    id: 'faq-2',
    question: 'Comment sont calculés mes indicateurs ?',
    answer:
      'Les statistiques sont simulées localement à partir de données de démonstration déterministes.',
  },
  {
    id: 'faq-3',
    question: 'Qui contacter pour un problème de paiement ?',
    answer: 'Le support SmartCanteen répond sur support@smartcanteen.test pendant les horaires ouvrés.',
  },
];

export const legalSections: LegalSection[] = [
  {
    id: 'legal-privacy',
    title: 'Confidentialité',
    body:
      "Cette version locale ne synchronise aucune donnée hors de l'appareil. Les informations affichées proviennent de constantes de démonstration.",
  },
  {
    id: 'legal-terms',
    title: 'Conditions de réservation',
    body:
      "Les réservations générées dans la maquette ne déclenchent aucun paiement réel et expirent avec la session de l'application.",
  },
  {
    id: 'legal-responsibility',
    title: 'Responsabilité',
    body:
      "Cette interface sert uniquement à présenter un flux mobile. Aucun engagement contractuel n'est créé par les contenus affichés.",
  },
];

export const homeInfoBanner: InfoBanner = {
  tone: 'success',
  title: 'Cap sur le prochain service',
  message: 'Les créneaux de lundi ouvrent avec un stock limité sur 12h30. Pensez à réserver tôt.',
  ctaLabel: 'Réserver',
};

export const impactStats: ImpactStat[] = [
  {
    id: 'impact-meals',
    value: '128',
    label: 'Repas sauvés',
    description: 'Depuis votre inscription',
  },
  {
    id: 'impact-co2',
    value: '48 kg',
    label: 'CO2 évité',
    description: 'Impact estimé',
  },
  {
    id: 'impact-budget',
    value: '312 EUR',
    label: 'Budget préservé',
    description: 'Economies cumulées',
  },
];

export const userProfile: UserProfile = {
  id: 'user-jeanne-diallo',
  fullName: 'Jeanne Diallo',
  initials: 'JD',
  roleLabel: 'Product Designer',
  company: 'SmartCanteen Studio',
  subtitle: 'Product Designer · SmartCanteen Studio',
  email: 'jeanne.diallo@smartcanteen.test',
  phone: '+33 6 12 34 56 78',
  mealPreferencesSummary: 'Végétarien, sans arachide, faible en gluten',
  memberSinceLabel: 'Membre depuis mars 2024',
  walletBalanceLabel: '24,50 EUR disponibles',
  stats: [...profileStats],
};

const defaultReservationStatus: ReservationStatus = 'upcoming';

function createReservation(
  id: string,
  dayId: string,
  slotId: string,
  mealId: string,
  createdAt: string,
  status: ReservationStatus = defaultReservationStatus,
  isUnread = false,
  pickupCode = 'SC-921',
): Reservation {
  const day = findReservationDay(dayId);
  const slot = findReservationSlot(slotId);
  const meal = findMealOption(mealId);

  return {
    id,
    createdAt,
    status,
    pickupCode,
    isUnread,
    day,
    slot,
    meal,
  };
}

export const initialReservations: Reservation[] = [
  createReservation(
    'reservation-upcoming-salmon',
    'day-2026-04-14',
    'slot-12-30',
    'meal-salmon-box',
    '2026-04-10T08:30:00.000Z',
    'upcoming',
    false,
    'SC-483',
  ),
  createReservation(
    'reservation-completed-pasta',
    'day-2026-04-11',
    'slot-12-00',
    'meal-pasta-pesto',
    '2026-04-09T10:00:00.000Z',
    'completed',
    false,
    'SC-224',
  ),
];

export const reservationOptions: ReservationOptionsData = {
  days: reservationDays,
  slots: reservationSlots,
  mealOptions,
  infoBanner: homeInfoBanner,
};

export const profileScreenDataMap: Record<ProfileScreenKey, ProfileScreenData> = {
  allergensAndDiets: {
    key: 'allergensAndDiets',
    title: 'Allergènes & régimes',
    description: 'Gestion de vos allergies, régimes et exclusions.',
    sections: [
      {
        id: 'diet',
        title: 'Régime actif',
        items: [
          { label: 'Choix principal', value: 'Végétarien' },
          { label: 'Option prioritaire', value: 'Faible en gluten' },
          { label: 'Résumé', value: userProfile.mealPreferencesSummary },
        ],
      },
      {
        id: 'allergies',
        title: 'Allergies déclarées',
        items: [
          { label: 'Arachides', value: 'À éviter strictement' },
          { label: 'Fruits à coque', value: 'Signalement en cuisine' },
          { label: 'Lait', value: 'Tolérance légère' },
        ],
      },
      {
        id: 'exclusions',
        title: 'Préférences de service',
        items: [
          { label: 'Préparation', value: 'Sauces servies à part' },
          { label: 'Desserts', value: 'Priorité aux options fruitées' },
        ],
      },
    ],
    callout: {
      tone: 'info',
      title: 'Cuisine prévenue',
      message: 'Ces informations restent locales mais structurent déjà le futur filtre repas.',
    },
  },
  notifications: {
    key: 'notifications',
    title: 'Notifications',
    description: 'Choisissez comment SmartCanteen vous contacte.',
    sections: [
      {
        id: 'notification-summary',
        title: 'Résumé',
        items: [
          { label: 'Canal principal', value: 'Push' },
          { label: 'Rythme', value: 'Rappels utiles uniquement' },
        ],
      },
    ],
    notificationSettings,
  },
  payment: {
    key: 'payment',
    title: 'Paiement',
    description: 'Cartes enregistrées, portefeuille et badge cantine.',
    sections: [
      {
        id: 'wallet',
        title: 'Portefeuille SmartCanteen',
        items: [
          { label: 'Solde', value: userProfile.walletBalanceLabel },
          { label: 'Dernier rechargement', value: 'Ajout de 15,00 EUR lundi' },
          { label: 'Paiement par défaut', value: 'Carte entreprise •• 0428' },
        ],
      },
    ],
    paymentMethods,
    callout: {
      tone: 'success',
      title: 'Paiement local uniquement',
      message: 'Aucun moyen de paiement réel n est débité dans cette maquette.',
    },
  },
  helpFaq: {
    key: 'helpFaq',
    title: 'Aide & FAQ',
    description: 'Accès rapide au support et aux réponses fréquentes.',
    sections: [
      {
        id: 'support',
        title: 'Support',
        items: [
          { label: 'Email', value: 'support@smartcanteen.test' },
          { label: 'Disponibilité', value: 'Lun-Ven 9h-18h' },
          { label: 'Temps de réponse', value: 'Moins de 24h ouvrées' },
        ],
      },
    ],
    faqItems,
    callout: {
      tone: 'warning',
      title: 'Besoin d aide immédiate ?',
      message: 'Le support local est simulé mais les questions fréquentes suivent le mockup final.',
    },
  },
  termsOfUse: {
    key: 'termsOfUse',
    title: "Conditions d'utilisation",
    description: 'Cadre local de démonstration de l application SmartCanteen.',
    sections: [
      {
        id: 'product',
        title: 'Version affichée',
        items: [
          { label: 'Version', value: '0.1.0-demo' },
          { label: 'Build', value: 'smartcanteen-local' },
        ],
      },
    ],
    legalSections,
  },
};

export const appScenarioFlags: AppScenarioFlags = {
  home: 'success',
  reserveOptions: 'success',
  reserveSubmission: 'success',
  meals: 'success',
  profile: 'success',
  profileDetails: {
    allergensAndDiets: 'success',
    notifications: 'success',
    payment: 'success',
    helpFaq: 'success',
    termsOfUse: 'success',
  },
};

export function findReservationDay(dayId: string) {
  const day = reservationDays.find((entry) => entry.id === dayId);

  if (!day) {
    throw new Error(`Unknown reservation day: ${dayId}`);
  }

  return day;
}

export function findReservationSlot(slotId: string) {
  const slot = reservationSlots.find((entry) => entry.id === slotId);

  if (!slot) {
    throw new Error(`Unknown reservation slot: ${slotId}`);
  }

  return slot;
}

export function findMealOption(mealId: string) {
  const meal = mealOptions.find((entry) => entry.id === mealId);

  if (!meal) {
    throw new Error(`Unknown meal option: ${mealId}`);
  }

  return meal;
}

function compareReservationDates(left: Reservation, right: Reservation) {
  return (
    new Date(`${left.day.isoDate}T${left.slot.startsAt}:00`).getTime() -
    new Date(`${right.day.isoDate}T${right.slot.startsAt}:00`).getTime()
  );
}

export function filterReservations(reservations: Reservation[], filter: MealFilter) {
  return reservations.filter((reservation) => {
    if (filter.dayId && reservation.day.id !== filter.dayId) {
      return false;
    }

    switch (filter.category) {
      case 'upcoming':
        return reservation.status === 'upcoming';
      case 'completed':
        return reservation.status === 'completed';
      case 'cancelled':
        return reservation.status === 'cancelled';
      case 'unread':
        return reservation.isUnread;
      case 'all':
      default:
        return true;
    }
  });
}

export function buildHomeSummary(reservations: Reservation[]): HomeSummary {
  const activeReservations = reservations
    .filter((reservation) => reservation.status === 'upcoming')
    .sort(compareReservationDates);

  return {
    greeting: 'Bonjour Jeanne',
    subtitle: 'Votre prochaine pause repas se prepare ici.',
    reservedMealsCount: 126 + reservations.filter((reservation) => reservation.status !== 'cancelled').length,
    activeReservationsCount: activeReservations.length,
    nextReservation: activeReservations[0] ?? null,
    impactStats,
    infoBanner: homeInfoBanner,
    quickTip: 'Pensez au retrait de 12h30: c est le premier a se remplir.',
  };
}

export function hasHomeSummaryContent(summary: HomeSummary) {
  return summary.nextReservation !== null;
}

export function hasProfileContent(profile: UserProfile) {
  return profile.stats.length > 0;
}

export function hasProfileScreenContent(screenData: ProfileScreenData) {
  if (screenData.sections.length > 0) {
    return true;
  }

  switch (screenData.key) {
    case 'notifications':
      return screenData.notificationSettings.length > 0;
    case 'payment':
      return screenData.paymentMethods.length > 0;
    case 'helpFaq':
      return screenData.faqItems.length > 0;
    case 'termsOfUse':
      return screenData.legalSections.length > 0;
    case 'allergensAndDiets':
    default:
      return false;
  }
}

export function buildProfileData(scenario: AppScenarioFlags['profile']) {
  if (scenario === 'empty') {
    return {
      ...userProfile,
      stats: [],
      walletBalanceLabel: 'Solde indisponible',
    };
  }

  return userProfile;
}

export function buildProfileScreenData(
  key: ProfileScreenKey,
  scenario: AppScenarioFlags['profileDetails'][ProfileScreenKey],
) {
  const data = profileScreenDataMap[key];

  if (scenario === 'empty') {
    switch (key) {
      case 'notifications':
        return {
          ...data,
          sections: [],
          notificationSettings: [],
        };
      case 'payment':
        return {
          ...data,
          sections: [],
          paymentMethods: [],
        };
      case 'helpFaq':
        return {
          ...data,
          sections: [],
          faqItems: [],
        };
      case 'termsOfUse':
        return {
          ...data,
          sections: [],
          legalSections: [],
        };
      case 'allergensAndDiets':
      default:
        return {
          ...data,
          sections: [],
        };
    }
  }

  return data;
}

export const initialHomeSummary = buildHomeSummary(initialReservations);
