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
} from '../data/mock-data';
import type {
  HomeSummary,
  MealFilter,
  ProfileScreenData,
  ProfileScreenKey,
  Reservation,
  ReservationOptionsData,
  SubmitReservationInput,
  UserProfile,
} from '../types';

export const MOCK_API_DELAY_MS = 250;

let reservationSequence = 0;

function cloneReservation(reservation: Reservation): Reservation {
  return {
    ...reservation,
    day: { ...reservation.day },
    slot: { ...reservation.slot },
    meal: {
      ...reservation.meal,
      tags: reservation.meal.tags.map((tag) => ({ ...tag })),
    },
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

export function resetMockApiState() {
  reservationSequence = 0;
}

export function getHomeSummary(): Promise<HomeSummary> {
  return withScenario(
    appScenarioFlags.home,
    'home',
    () => buildHomeSummary(initialReservations.map(cloneReservation)),
    () => ({
      ...buildHomeSummary([]),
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
    appScenarioFlags.reserve,
    'reserve',
    () => ({
      ...reservationOptions,
      days: reservationOptions.days.map((day) => ({ ...day })),
      slots: reservationOptions.slots.map((slot) => ({ ...slot })),
      mealOptions: reservationOptions.mealOptions.map((meal) => ({
        ...meal,
        tags: meal.tags.map((tag) => ({ ...tag })),
      })),
      infoBanner: { ...reservationOptions.infoBanner },
    }),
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
    () => filterReservations(initialReservations.map(cloneReservation), filter),
    () => [],
  );
}

export function submitReservation(input: SubmitReservationInput): Promise<Reservation> {
  return withScenario(
    appScenarioFlags.reserve,
    'reserve',
    () => {
      reservationSequence += 1;

      return {
        id: `reservation-generated-${reservationSequence}`,
        createdAt: new Date(Date.UTC(2026, 3, 12, 9, reservationSequence)).toISOString(),
        status: 'upcoming',
        pickupCode: `SC-${500 + reservationSequence}`,
        isUnread: true,
        day: findReservationDay(input.dayId),
        slot: findReservationSlot(input.slotId),
        meal: findMealOption(input.mealOptionId),
        notes: input.notes,
      };
    },
    () => {
      throw new Error('No reservation options available');
    },
  );
}

export function getProfile(): Promise<UserProfile> {
  return withScenario(
    appScenarioFlags.profile,
    'profile',
    () => buildProfileData('success'),
    () => buildProfileData('empty'),
  );
}

export function getProfileScreenData(screenKey: ProfileScreenKey): Promise<ProfileScreenData> {
  return withScenario(
    appScenarioFlags.profileDetails[screenKey],
    screenKey,
    () => buildProfileScreenData(screenKey, 'success'),
    () => buildProfileScreenData(screenKey, 'empty'),
  );
}
