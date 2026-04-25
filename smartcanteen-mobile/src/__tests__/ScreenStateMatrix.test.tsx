import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { useFonts } from 'expo-font';

import AppShell from '../AppShell';
import { appScenarioFlags, mealOptions, reservationDays, reservationSlots, userProfile } from '../data/mock-data';
import { MOCK_API_DELAY_MS, resetMockApiState } from '../services/mockApi';

jest.mock('expo-font', () => ({
  useFonts: jest.fn(),
}));

const mockedUseFonts = useFonts as jest.MockedFunction<typeof useFonts>;
const defaultScenarioFlags = JSON.parse(JSON.stringify(appScenarioFlags));

async function flushMockApiDelay() {
  await act(async () => {
    jest.advanceTimersByTime(MOCK_API_DELAY_MS);
    await Promise.resolve();
  });
}

async function loginWithoutHydration() {
  fireEvent.changeText(await screen.findByPlaceholderText('Adresse e-mail'), userProfile.email);
  fireEvent.changeText(screen.getByPlaceholderText('Mot de passe'), 'ChangeMe123!');
  fireEvent.press(screen.getByText('Se connecter'));
}

async function loginAndHydrateApp() {
  await loginWithoutHydration();
  await flushMockApiDelay();
  await flushMockApiDelay();
}

describe('SmartCanteen screen state matrix', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    mockedUseFonts.mockReset();
    mockedUseFonts.mockReturnValue([true, null]);
    resetMockApiState();
    Object.assign(appScenarioFlags, JSON.parse(JSON.stringify(defaultScenarioFlags)));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('shows the reserve loading state before options hydrate', async () => {
    render(<AppShell />);

    await loginWithoutHydration();
    fireEvent.press(await screen.findByText('Réserver'));

    expect(screen.getByText('Chargement des réservations')).toBeTruthy();
  });

  it('shows the reserve empty state when no options are available', async () => {
    appScenarioFlags.reserveOptions = 'empty';

    render(<AppShell />);

    await loginAndHydrateApp();
    fireEvent.press(await screen.findByText('Réserver'));

    expect(await screen.findByText('Aucun service ouvert')).toBeTruthy();
    expect(screen.getByText('Réessayer')).toBeTruthy();
  });

  it('shows the reserve options error state when loading options fails', async () => {
    appScenarioFlags.reserveOptions = 'error';

    render(<AppShell />);

    await loginAndHydrateApp();
    fireEvent.press(await screen.findByText('Réserver'));
    await flushMockApiDelay();

    expect(await screen.findByText('Impossible de charger les options')).toBeTruthy();
    expect(screen.getByText('Réessayer')).toBeTruthy();
  });

  it('keeps the reserve form mounted and shows an inline error when submission fails', async () => {
    appScenarioFlags.reserveSubmission = 'error';

    render(<AppShell />);

    await loginAndHydrateApp();
    fireEvent.press(await screen.findByText('Réserver'));
    fireEvent.press(screen.getByTestId(`day-chip-${reservationDays[0].id}`));
    fireEvent.press(screen.getByTestId(`slot-chip-${reservationSlots[0].id}`));
    fireEvent.press(screen.getByTestId(`meal-option-${mealOptions[0].id}`));
    fireEvent.press(screen.getByText('Confirmer la réservation'));

    await flushMockApiDelay();

    expect(await screen.findByText('La réservation n’a pas pu être confirmée. Réessayez.')).toBeTruthy();
    expect(screen.getByText('Réserver un repas')).toBeTruthy();
    expect(screen.getByTestId(`day-chip-${reservationDays[0].id}`)).toBeTruthy();
    expect(screen.getByText('Confirmer la réservation')).toBeTruthy();
    expect(screen.queryByText('Impossible de charger les options')).toBeNull();
  });

  it('shows the meals loading state before reservations hydrate', async () => {
    render(<AppShell />);

    await loginWithoutHydration();
    fireEvent.press(await screen.findByText('Mes repas'));

    expect(screen.getByText('Chargement de vos repas')).toBeTruthy();
  });

  it('shows the meals empty state when there are no reservations', async () => {
    appScenarioFlags.meals = 'empty';

    render(<AppShell />);

    await loginAndHydrateApp();
    fireEvent.press(await screen.findByText('Mes repas'));

    expect(await screen.findByText('Aucun repas enregistré')).toBeTruthy();
  });

  it('shows the meals error state when reservations fail to load', async () => {
    appScenarioFlags.meals = 'error';

    render(<AppShell />);

    await loginAndHydrateApp();
    fireEvent.press(await screen.findByText('Mes repas'));

    expect(await screen.findByText('Impossible de charger vos repas')).toBeTruthy();
    expect(screen.getByText('Réessayer')).toBeTruthy();
  });

  it('reveals the new upcoming reservation even if meals previously stayed on a past filter', async () => {
    render(<AppShell />);

    await loginAndHydrateApp();
    fireEvent.press(await screen.findByText('Mes repas'));
    fireEvent.press(screen.getByText('Passés'));

    await waitFor(() => {
      expect(screen.queryByText('Saumon teriyaki')).toBeNull();
    });
    expect(screen.getByText('Penne pesto verde')).toBeTruthy();

    fireEvent.press(screen.getByText('Réserver'));
    fireEvent.press(screen.getByTestId(`day-chip-${reservationDays[0].id}`));
    fireEvent.press(screen.getByTestId(`slot-chip-${reservationSlots[0].id}`));
    fireEvent.press(screen.getByTestId(`meal-option-${mealOptions[0].id}`));
    fireEvent.press(screen.getByText('Confirmer la réservation'));

    await flushMockApiDelay();

    fireEvent.press(await screen.findByText('Voir mes repas'));

    await flushMockApiDelay();

    expect(await screen.findByText(mealOptions[0].name)).toBeTruthy();
    expect(screen.queryByText('Penne pesto verde')).toBeNull();
  });
});
