import type { ReactNode } from 'react';
import { createContext, useContext, useState } from 'react';

import {
  appScenarioFlags,
  buildHomeSummary,
  buildProfileData,
  buildProfileScreenData,
  filterReservations,
  initialHomeSummary,
  initialReservations,
  profileScreenDataMap,
  reservationOptions,
} from '../data/mock-data';
import {
  getHomeSummary,
  getProfile,
  getProfileScreenData,
  getReservationOptions,
  submitReservation as submitReservationRequest,
} from '../services';
import type {
  AsyncState,
  HomeSummary,
  MealFilter,
  ProfileScreenData,
  ProfileScreenKey,
  Reservation,
  ReservationOptionsData,
  SubmitReservationInput,
  UserProfile,
} from '../types';

type ProfileScreenStateMap = Record<ProfileScreenKey, AsyncState<ProfileScreenData>>;

type AppContextValue = {
  appName: string;
  reservations: Reservation[];
  reservationOptionsState: AsyncState<ReservationOptionsData>;
  homeSummaryState: AsyncState<HomeSummary>;
  profileState: AsyncState<UserProfile>;
  profileScreenStates: ProfileScreenStateMap;
  hasUnreadMeals: boolean;
  unreadReservationsCount: number;
  getFilteredReservations: (filter: MealFilter) => Reservation[];
  loadHomeSummary: () => Promise<HomeSummary | null>;
  loadReservationOptions: () => Promise<ReservationOptionsData | null>;
  loadProfile: () => Promise<UserProfile | null>;
  loadProfileScreenData: (screenKey: ProfileScreenKey) => Promise<ProfileScreenData | null>;
  submitReservation: (input: SubmitReservationInput) => Promise<Reservation | null>;
  clearUnreadMeals: () => void;
  refreshHomeSummary: () => HomeSummary;
};

function createAsyncSuccessState<T>(data: T): AsyncState<T> {
  return {
    status: 'success',
    data,
    error: null,
  };
}

function createAsyncLoadingState<T>(currentData: T | null): AsyncState<T> {
  return {
    status: 'loading',
    data: currentData,
    error: null,
  };
}

function createAsyncErrorState<T>(error: unknown, currentData: T | null): AsyncState<T> {
  return {
    status: 'error',
    data: currentData,
    error: error instanceof Error ? error.message : 'Unknown error',
  };
}

function createAsyncEmptyState<T>(currentData: T | null): AsyncState<T> {
  return {
    status: 'empty',
    data: currentData,
    error: null,
  };
}

function createInitialProfileScreenStates(): ProfileScreenStateMap {
  return {
    personalInfo: createInitialProfileScreenState('personalInfo'),
    mealPreferences: createInitialProfileScreenState('mealPreferences'),
    notifications: createInitialProfileScreenState('notifications'),
    helpCenter: createInitialProfileScreenState('helpCenter'),
    about: createInitialProfileScreenState('about'),
  };
}

function createScenarioErrorMessage(scope: string) {
  return new Error(`Deterministic mockApi error for ${scope}`);
}

function createInitialReservationOptionsState(): AsyncState<ReservationOptionsData> {
  if (appScenarioFlags.reserve === 'error') {
    return createAsyncErrorState<ReservationOptionsData>(createScenarioErrorMessage('reserve'), null);
  }

  if (appScenarioFlags.reserve === 'empty') {
    return createAsyncEmptyState({
      days: [],
      slots: [],
      mealOptions: [],
      infoBanner: {
        tone: 'warning',
        title: 'Aucun service ouvert',
        message: 'Les reservations seront rechargees plus tard.',
      },
    });
  }

  return createAsyncSuccessState(reservationOptions);
}

function createInitialHomeSummaryState(): AsyncState<HomeSummary> {
  if (appScenarioFlags.home === 'error') {
    return createAsyncErrorState<HomeSummary>(createScenarioErrorMessage('home'), null);
  }

  if (appScenarioFlags.home === 'empty') {
    return createAsyncEmptyState({
      ...buildHomeSummary([]),
      impactStats: [],
      nextReservation: null,
    });
  }

  return createAsyncSuccessState(initialHomeSummary);
}

function createInitialProfileState(): AsyncState<UserProfile> {
  if (appScenarioFlags.profile === 'error') {
    return createAsyncErrorState<UserProfile>(createScenarioErrorMessage('profile'), null);
  }

  if (appScenarioFlags.profile === 'empty') {
    return createAsyncEmptyState(buildProfileData('empty'));
  }

  return createAsyncSuccessState(buildProfileData('success'));
}

function createInitialProfileScreenState(screenKey: ProfileScreenKey): AsyncState<ProfileScreenData> {
  const scenario = appScenarioFlags.profileDetails[screenKey];

  if (scenario === 'error') {
    return createAsyncErrorState<ProfileScreenData>(createScenarioErrorMessage(screenKey), null);
  }

  if (scenario === 'empty') {
    return createAsyncEmptyState(buildProfileScreenData(screenKey, 'empty'));
  }

  return createAsyncSuccessState(buildProfileScreenData(screenKey, 'success'));
}

const AppContext = createContext<AppContextValue>({
  appName: 'SmartCanteen',
  reservations: initialReservations,
  reservationOptionsState: createInitialReservationOptionsState(),
  homeSummaryState: createInitialHomeSummaryState(),
  profileState: createInitialProfileState(),
  profileScreenStates: createInitialProfileScreenStates(),
  hasUnreadMeals: false,
  unreadReservationsCount: 0,
  getFilteredReservations: () => initialReservations,
  loadHomeSummary: async () => initialHomeSummary,
  loadReservationOptions: async () => reservationOptions,
  loadProfile: async () => buildProfileData('success'),
  loadProfileScreenData: async (screenKey) => profileScreenDataMap[screenKey],
  submitReservation: async () => null,
  clearUnreadMeals: () => undefined,
  refreshHomeSummary: () => initialHomeSummary,
});

type AppProviderProps = {
  children: ReactNode;
};

export function AppProvider({ children }: AppProviderProps) {
  const [reservations, setReservations] = useState<Reservation[]>(initialReservations);
  const [reservationOptionsState, setReservationOptionsState] = useState<AsyncState<ReservationOptionsData>>(
    createInitialReservationOptionsState(),
  );
  const [homeSummaryState, setHomeSummaryState] = useState<AsyncState<HomeSummary>>(createInitialHomeSummaryState());
  const [profileState, setProfileState] = useState<AsyncState<UserProfile>>(createInitialProfileState());
  const [profileScreenStates, setProfileScreenStates] = useState<ProfileScreenStateMap>(
    createInitialProfileScreenStates(),
  );

  const unreadReservationsCount = reservations.filter((reservation) => reservation.isUnread).length;
  const hasUnreadMeals = unreadReservationsCount > 0;

  function getFilteredReservations(filter: MealFilter) {
    return filterReservations(reservations, filter);
  }

  function refreshHomeSummary() {
    const nextHomeSummary = buildHomeSummary(reservations);

    setHomeSummaryState(createAsyncSuccessState(nextHomeSummary));

    return nextHomeSummary;
  }

  async function loadHomeSummary() {
    setHomeSummaryState((current) => createAsyncLoadingState(current.data));

    try {
      const responseSummary = await getHomeSummary();
      const nextHomeSummary =
        responseSummary.nextReservation || responseSummary.impactStats.length > 0
          ? buildHomeSummary(reservations)
          : responseSummary;
      const nextState =
        nextHomeSummary.nextReservation || nextHomeSummary.impactStats.length > 0
          ? createAsyncSuccessState(nextHomeSummary)
          : createAsyncEmptyState(nextHomeSummary);

      setHomeSummaryState(nextState);
      return nextHomeSummary;
    } catch (error) {
      setHomeSummaryState((current) => createAsyncErrorState(error, current.data));
      return null;
    }
  }

  async function loadReservationOptions() {
    setReservationOptionsState((current) => createAsyncLoadingState(current.data));

    try {
      const nextReservationOptions = await getReservationOptions();
      const nextState =
        nextReservationOptions.days.length > 0
          ? createAsyncSuccessState(nextReservationOptions)
          : createAsyncEmptyState(nextReservationOptions);

      setReservationOptionsState(nextState);
      return nextReservationOptions;
    } catch (error) {
      setReservationOptionsState((current) => createAsyncErrorState(error, current.data));
      return null;
    }
  }

  async function loadProfile() {
    setProfileState((current) => createAsyncLoadingState(current.data));

    try {
      const nextProfile = await getProfile();
      const nextState =
        nextProfile.stats.length > 0
          ? createAsyncSuccessState(nextProfile)
          : createAsyncEmptyState(nextProfile);

      setProfileState(nextState);
      return nextProfile;
    } catch (error) {
      setProfileState((current) => createAsyncErrorState(error, current.data));
      return null;
    }
  }

  async function loadProfileScreenData(screenKey: ProfileScreenKey) {
    setProfileScreenStates((current) => ({
      ...current,
      [screenKey]: createAsyncLoadingState(current[screenKey].data),
    }));

    try {
      const nextScreenData = await getProfileScreenData(screenKey);
      const nextState =
        nextScreenData.sections.length > 0 ||
        (nextScreenData.faqItems?.length ?? 0) > 0 ||
        (nextScreenData.notificationSettings?.length ?? 0) > 0 ||
        (nextScreenData.paymentMethods?.length ?? 0) > 0 ||
        (nextScreenData.legalSections?.length ?? 0) > 0
          ? createAsyncSuccessState(nextScreenData)
          : createAsyncEmptyState(nextScreenData);

      setProfileScreenStates((current) => ({
        ...current,
        [screenKey]: nextState,
      }));

      return nextScreenData;
    } catch (error) {
      setProfileScreenStates((current) => ({
        ...current,
        [screenKey]: createAsyncErrorState(error, current[screenKey].data),
      }));

      return null;
    }
  }

  async function submitReservation(input: SubmitReservationInput) {
    try {
      const createdReservation = await submitReservationRequest(input);

      setReservations((currentReservations) => {
        const nextReservations = [createdReservation, ...currentReservations];

        setHomeSummaryState(createAsyncSuccessState(buildHomeSummary(nextReservations)));

        return nextReservations;
      });

      return createdReservation;
    } catch (error) {
      setReservationOptionsState((current) => createAsyncErrorState(error, current.data));
      return null;
    }
  }

  function clearUnreadMeals() {
    setReservations((currentReservations) =>
      currentReservations.map((reservation) =>
        reservation.isUnread ? { ...reservation, isUnread: false } : reservation,
      ),
    );
  }

  return (
    <AppContext.Provider
      value={{
        appName: 'SmartCanteen',
        reservations,
        reservationOptionsState,
        homeSummaryState,
        profileState,
        profileScreenStates,
        hasUnreadMeals,
        unreadReservationsCount,
        getFilteredReservations,
        loadHomeSummary,
        loadReservationOptions,
        loadProfile,
        loadProfileScreenData,
        submitReservation,
        clearUnreadMeals,
        refreshHomeSummary,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
