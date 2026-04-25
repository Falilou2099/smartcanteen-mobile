import {
  appScenarioFlags,
  buildHomeSummary,
  buildProfileData,
  buildProfileScreenData,
  filterReservations,
  findMealOption,
  findReservationDay,
  findReservationSlot,
  initialReservations,
  reservationOptions,
  userProfile,
} from '../data/mock-data';
import type {
  AuthSession,
  HomeSummary,
  MealFilter,
  MealOption,
  NotificationSetting,
  PaymentMethod,
  ProfileDetailSection,
  ProfileScreenData,
  ProfileScreenKey,
  Reservation,
  ReservationDay,
  ReservationOptionsData,
  ReservationSlot,
  SignInInput,
  SubmitReservationInput,
  UserProfile,
} from '../types';

export const MOCK_API_DELAY_MS = 250;
export const MOCK_AUTH_PASSWORD = 'ChangeMe123!';

type RuntimeStore = {
  authSession: AuthSession | null;
  reservations: Reservation[];
  reservationSequence: number;
};

let runtimeStore: RuntimeStore = createInitialRuntimeStore();

function createInitialRuntimeStore(): RuntimeStore {
  return {
    authSession: null,
    reservations: cloneReservations(initialReservations),
    reservationSequence: 0,
  };
}

function cloneAuthSession(session: AuthSession): AuthSession {
  return { ...session };
}

function cloneReservationDay(day: ReservationDay): ReservationDay {
  return { ...day };
}

function cloneReservationSlot(slot: ReservationSlot): ReservationSlot {
  return { ...slot };
}

function cloneMealOption(meal: MealOption): MealOption {
  return {
    ...meal,
    tags: meal.tags.map((tag) => ({ ...tag })),
  };
}

function cloneReservation(reservation: Reservation): Reservation {
  return {
    ...reservation,
    day: cloneReservationDay(reservation.day),
    slot: cloneReservationSlot(reservation.slot),
    meal: cloneMealOption(reservation.meal),
  };
}

function cloneReservations(reservations: Reservation[]): Reservation[] {
  return reservations.map(cloneReservation);
}

function cloneProfile(profile: UserProfile): UserProfile {
  return {
    ...profile,
    stats: profile.stats.map((stat) => ({ ...stat })),
  };
}

function cloneNotificationSettings(settings: NotificationSetting[]) {
  return settings.map((setting) => ({ ...setting }));
}

function clonePaymentMethods(methods: PaymentMethod[]) {
  return methods.map((method) => ({ ...method }));
}

function cloneProfileSections(sections: ProfileDetailSection[]): ProfileDetailSection[] {
  return sections.map((section) => ({
    ...section,
    items: section.items.map((item) => ({ ...item })),
  }));
}

function cloneProfileScreenData(screenData: ProfileScreenData): ProfileScreenData {
  switch (screenData.key) {
    case 'notifications':
      return {
        ...screenData,
        sections: cloneProfileSections(screenData.sections),
        callout: screenData.callout ? { ...screenData.callout } : undefined,
        notificationSettings: cloneNotificationSettings(screenData.notificationSettings),
      };
    case 'payment':
      return {
        ...screenData,
        sections: cloneProfileSections(screenData.sections),
        callout: screenData.callout ? { ...screenData.callout } : undefined,
        paymentMethods: clonePaymentMethods(screenData.paymentMethods),
      };
    case 'helpFaq':
      return {
        ...screenData,
        sections: cloneProfileSections(screenData.sections),
        callout: screenData.callout ? { ...screenData.callout } : undefined,
        faqItems: screenData.faqItems.map((item) => ({ ...item })),
      };
    case 'termsOfUse':
      return {
        ...screenData,
        sections: cloneProfileSections(screenData.sections),
        callout: screenData.callout ? { ...screenData.callout } : undefined,
        legalSections: screenData.legalSections.map((section) => ({ ...section })),
      };
    case 'allergensAndDiets':
    default:
      return {
        ...screenData,
        sections: cloneProfileSections(screenData.sections),
        callout: screenData.callout ? { ...screenData.callout } : undefined,
      };
  }
}

function cloneReservationOptions(options: ReservationOptionsData): ReservationOptionsData {
  return {
    ...options,
    days: options.days.map(cloneReservationDay),
    slots: options.slots.map(cloneReservationSlot),
    mealOptions: options.mealOptions.map(cloneMealOption),
    infoBanner: { ...options.infoBanner },
  };
}

function cloneHomeSummary(summary: HomeSummary): HomeSummary {
  return {
    ...summary,
    nextReservation: summary.nextReservation ? cloneReservation(summary.nextReservation) : null,
    impactStats: summary.impactStats.map((stat) => ({ ...stat })),
    infoBanner: { ...summary.infoBanner },
  };
}

function delay() {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, MOCK_API_DELAY_MS);
  });
}

function createScenarioError(scope: string) {
  return new Error(`Deterministic mockApi error for ${scope}`);
}

async function withScenario<T>(
  scenario: 'success' | 'empty' | 'error',
  scope: string,
  successValue: () => T,
  emptyValue: () => T,
) {
  await delay();

  if (scenario === 'error') {
    throw createScenarioError(scope);
  }

  if (scenario === 'empty') {
    return emptyValue();
  }

  return successValue();
}

function createReservationFromInput(input: SubmitReservationInput): Reservation {
  runtimeStore.reservationSequence += 1;

  return {
    id: `reservation-generated-${runtimeStore.reservationSequence}`,
    createdAt: new Date(Date.UTC(2026, 3, 12, 9, runtimeStore.reservationSequence)).toISOString(),
    status: 'upcoming',
    pickupCode: `SC-${500 + runtimeStore.reservationSequence}`,
    isUnread: true,
    day: cloneReservationDay(findReservationDay(input.dayId)),
    slot: cloneReservationSlot(findReservationSlot(input.slotId)),
    meal: cloneMealOption(findMealOption(input.mealOptionId)),
    notes: input.notes,
  };
}

export function getCurrentReservationsSnapshot() {
  return cloneReservations(runtimeStore.reservations);
}

export function getCurrentHomeSummarySnapshot() {
  return cloneHomeSummary(buildHomeSummary(runtimeStore.reservations));
}

export function resetMockApiState() {
  runtimeStore = createInitialRuntimeStore();
}

export async function signIn(input: SignInInput): Promise<AuthSession> {
  await Promise.resolve();

  const normalizedEmail = input.email.trim().toLowerCase();

  if (normalizedEmail !== userProfile.email.toLowerCase() || input.password !== MOCK_AUTH_PASSWORD) {
    throw new Error('Adresse e-mail ou mot de passe incorrect.');
  }

  const nextSession = {
    id: userProfile.id,
    email: userProfile.email,
    fullName: userProfile.fullName,
  };

  runtimeStore.authSession = nextSession;

  return cloneAuthSession(nextSession);
}

export function signOut() {
  runtimeStore.authSession = null;
}

export function getHomeSummary(): Promise<HomeSummary> {
  return withScenario(
    appScenarioFlags.home,
    'home',
    () => cloneHomeSummary(buildHomeSummary(runtimeStore.reservations)),
    () => ({
      ...cloneHomeSummary(buildHomeSummary([])),
      impactStats: [],
      infoBanner: {
        tone: 'info',
        title: 'Aucune reservation',
        message: 'Aucune donnee accueil disponible pour le moment.',
      },
      quickTip: 'Aucun conseil disponible.',
    }),
  );
}

export function getReservationOptions(): Promise<ReservationOptionsData> {
  return withScenario(
    appScenarioFlags.reserveOptions,
    'reserveOptions',
    () => cloneReservationOptions(reservationOptions),
    () => ({
      days: [],
      slots: [],
      mealOptions: [],
      infoBanner: {
        tone: 'warning',
        title: 'Aucun service ouvert',
        message: 'Les reservations seront rechargees plus tard.',
      },
    }),
  );
}

export function getMeals(filter: MealFilter): Promise<Reservation[]> {
  return withScenario(
    appScenarioFlags.meals,
    'meals',
    () => cloneReservations(filterReservations(runtimeStore.reservations, filter)),
    () => [],
  );
}

export function submitReservation(input: SubmitReservationInput): Promise<Reservation> {
  return withScenario(
    appScenarioFlags.reserveSubmission,
    'reserveSubmission',
    () => {
      const createdReservation = createReservationFromInput(input);

      runtimeStore.reservations = [createdReservation, ...runtimeStore.reservations];

      return cloneReservation(createdReservation);
    },
    () => {
      throw new Error('No reservation could be created');
    },
  );
}

export function clearUnreadReservations(): Promise<Reservation[]> {
  return (async () => {
    await delay();

    runtimeStore.reservations = runtimeStore.reservations.map((reservation) => ({
      ...reservation,
      isUnread: false,
    }));

    return cloneReservations(runtimeStore.reservations);
  })();
}

export function getProfile(): Promise<UserProfile> {
  return withScenario(
    appScenarioFlags.profile,
    'profile',
    () => cloneProfile(buildProfileData('success')),
    () => cloneProfile(buildProfileData('empty')),
  );
}

export function getProfileScreenData(screenKey: ProfileScreenKey): Promise<ProfileScreenData> {
  return withScenario(
    appScenarioFlags.profileDetails[screenKey],
    screenKey,
    () => cloneProfileScreenData(buildProfileScreenData(screenKey, 'success')),
    () => cloneProfileScreenData(buildProfileScreenData(screenKey, 'empty')),
  );
}
