import type { ReactNode } from 'react';
import { createContext, useContext, useEffect, useState } from 'react';

import { filterReservations } from '../data/mock-data';
import {
  clearUnreadReservations,
  getCurrentHomeSummarySnapshot,
  getCurrentReservationsSnapshot,
  getHomeSummary,
  getMeals,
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
  mealsState: AsyncState<Reservation[]>;
  reservationOptionsState: AsyncState<ReservationOptionsData>;
  homeSummaryState: AsyncState<HomeSummary>;
  profileState: AsyncState<UserProfile>;
  profileScreenStates: ProfileScreenStateMap;
  hasUnreadMeals: boolean;
  unreadReservationsCount: number;
  getFilteredReservations: (filter: MealFilter) => Reservation[];
  loadMeals: () => Promise<Reservation[] | null>;
  loadHomeSummary: () => Promise<HomeSummary | null>;
  loadReservationOptions: () => Promise<ReservationOptionsData | null>;
  loadProfile: () => Promise<UserProfile | null>;
  loadProfileScreenData: (screenKey: ProfileScreenKey) => Promise<ProfileScreenData | null>;
  submitReservation: (input: SubmitReservationInput) => Promise<Reservation | null>;
  clearUnreadMeals: () => Promise<void>;
  refreshHomeSummary: () => HomeSummary;
};

const initialAsyncState = {
  status: 'loading',
  data: null,
  error: null,
} as const;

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
    personalInfo: { status: 'idle', data: null, error: null },
    mealPreferences: { status: 'idle', data: null, error: null },
    notifications: { status: 'idle', data: null, error: null },
    helpCenter: { status: 'idle', data: null, error: null },
    about: { status: 'idle', data: null, error: null },
  };
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

type AppProviderProps = {
  children: ReactNode;
};

export function AppProvider({ children }: AppProviderProps) {
  const [mealsState, setMealsState] = useState<AsyncState<Reservation[]>>(initialAsyncState);
  const [reservationOptionsState, setReservationOptionsState] = useState<AsyncState<ReservationOptionsData>>(
    initialAsyncState,
  );
  const [homeSummaryState, setHomeSummaryState] = useState<AsyncState<HomeSummary>>(initialAsyncState);
  const [profileState, setProfileState] = useState<AsyncState<UserProfile>>(initialAsyncState);
  const [profileScreenStates, setProfileScreenStates] = useState<ProfileScreenStateMap>(
    createInitialProfileScreenStates(),
  );

  const reservations = mealsState.data ?? [];
  const unreadReservationsCount = reservations.filter((reservation) => reservation.isUnread).length;
  const hasUnreadMeals = unreadReservationsCount > 0;

  function getFilteredReservations(filter: MealFilter) {
    return filterReservations(reservations, filter);
  }

  function refreshHomeSummary() {
    const nextHomeSummary = getCurrentHomeSummarySnapshot();

    setHomeSummaryState(createAsyncSuccessState(nextHomeSummary));

    return nextHomeSummary;
  }

  async function loadMeals() {
    setMealsState((current) => createAsyncLoadingState(current.data));

    try {
      const nextMeals = await getMeals({ category: 'all' });
      const nextState =
        nextMeals.length > 0 ? createAsyncSuccessState(nextMeals) : createAsyncEmptyState(nextMeals);

      setMealsState(nextState);
      return nextMeals;
    } catch (error) {
      setMealsState((current) => createAsyncErrorState(error, current.data));
      return null;
    }
  }

  async function loadHomeSummary() {
    setHomeSummaryState((current) => createAsyncLoadingState(current.data));

    try {
      const nextHomeSummary = await getHomeSummary();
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
      const nextReservations = getCurrentReservationsSnapshot();

      setMealsState(
        nextReservations.length > 0
          ? createAsyncSuccessState(nextReservations)
          : createAsyncEmptyState(nextReservations),
      );
      setHomeSummaryState(createAsyncSuccessState(getCurrentHomeSummarySnapshot()));

      return createdReservation;
    } catch (error) {
      setReservationOptionsState((current) => createAsyncErrorState(error, current.data));
      return null;
    }
  }

  async function clearUnreadMeals() {
    const nextReservations = await clearUnreadReservations();

    setMealsState(
      nextReservations.length > 0
        ? createAsyncSuccessState(nextReservations)
        : createAsyncEmptyState(nextReservations),
    );
    setHomeSummaryState(createAsyncSuccessState(getCurrentHomeSummarySnapshot()));
  }

  useEffect(() => {
    void Promise.all([loadMeals(), loadHomeSummary(), loadReservationOptions(), loadProfile()]);
  }, []);

  return (
    <AppContext.Provider
      value={{
        appName: 'SmartCanteen',
        reservations,
        mealsState,
        reservationOptionsState,
        homeSummaryState,
        profileState,
        profileScreenStates,
        hasUnreadMeals,
        unreadReservationsCount,
        getFilteredReservations,
        loadMeals,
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
  const context = useContext(AppContext);

  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }

  return context;
}
