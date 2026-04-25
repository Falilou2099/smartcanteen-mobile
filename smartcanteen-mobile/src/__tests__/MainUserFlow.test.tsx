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

async function loginAndHydrateApp() {
  fireEvent.changeText(await screen.findByPlaceholderText('Adresse e-mail'), userProfile.email);
  fireEvent.changeText(screen.getByPlaceholderText('Mot de passe'), 'ChangeMe123!');
  fireEvent.press(screen.getByText('Se connecter'));
  await flushMockApiDelay();
  await flushMockApiDelay();
}

describe('SmartCanteen main user flow', () => {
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

  it('renders the home success state from the real summary data', async () => {
    render(<AppShell />);

    await loginAndHydrateApp();

    expect(await screen.findByText('Bonjour Jeanne')).toBeTruthy();
    expect(screen.getByText('Votre prochaine pause repas se prepare ici.')).toBeTruthy();
    expect(screen.getByText('Prochaine réservation')).toBeTruthy();
    expect(screen.getByText('Repas sauvés')).toBeTruthy();
    expect(screen.getByText('Réserver un repas')).toBeTruthy();
  });

  it('shows the home empty state when the scenario flags demand it', async () => {
    appScenarioFlags.home = 'empty';

    render(<AppShell />);

    await loginAndHydrateApp();

    expect(await screen.findByText('Aucune réservation pour le moment')).toBeTruthy();
    expect(screen.getByText('Réserver un repas')).toBeTruthy();
  });

  it('shows the home error state with a retry action when the scenario flags demand it', async () => {
    resetMockApiState();
    Object.assign(appScenarioFlags, JSON.parse(JSON.stringify(defaultScenarioFlags)));
    appScenarioFlags.home = 'error';

    render(<AppShell />);

    await loginAndHydrateApp();

    expect(await screen.findByText("Impossible de charger l'accueil")).toBeTruthy();
    expect(screen.getByText('Réessayer')).toBeTruthy();
  });

  it('filters the meals list with the rendered chips', async () => {
    render(<AppShell />);

    await loginAndHydrateApp();

    fireEvent.press(await screen.findByText('Mes repas'));

    expect(await screen.findByText('Saumon teriyaki')).toBeTruthy();
    expect(screen.getByText('Penne pesto verde')).toBeTruthy();

    fireEvent.press(screen.getByText('Passés'));

    await waitFor(() => {
      expect(screen.queryByText('Saumon teriyaki')).toBeNull();
    });
    expect(screen.getByText('Penne pesto verde')).toBeTruthy();

    fireEvent.press(screen.getByText('À venir'));

    await waitFor(() => {
      expect(screen.queryByText('Penne pesto verde')).toBeNull();
    });
    expect(screen.getByText('Saumon teriyaki')).toBeTruthy();
  });

  it('completes the reservation flow and clears the unread dot once meals are opened', async () => {
    render(<AppShell />);

    await loginAndHydrateApp();

    expect(screen.queryByTestId('tab-meals-unread-dot')).toBeNull();

    fireEvent.press(await screen.findByText('Réserver'));

    fireEvent.press(await screen.findByTestId(`day-chip-${reservationDays[0].id}`));
    fireEvent.press(screen.getByTestId(`slot-chip-${reservationSlots[0].id}`));
    fireEvent.press(screen.getByTestId(`meal-option-${mealOptions[0].id}`));
    fireEvent.press(screen.getByText('Confirmer la réservation'));

    await flushMockApiDelay();

    expect(await screen.findByText('Réservation confirmée')).toBeTruthy();
    expect(screen.getByTestId('success-overlay')).toHaveStyle({
      flex: 1,
      width: '100%',
    });
    expect(screen.getByTestId('success-panel')).toHaveStyle({
      flex: 1,
      justifyContent: 'center',
    });
    expect(screen.getByTestId('success-detail-meal')).toHaveTextContent(mealOptions[0].name);
    expect(screen.getByTestId('success-detail-slot')).toHaveTextContent(reservationSlots[0].label);
    expect(screen.getByText('Voir mes repas')).toBeTruthy();
    expect(screen.getByTestId('tab-meals-unread-dot')).toBeTruthy();

    fireEvent.press(screen.getByText('Voir mes repas'));

    await flushMockApiDelay();

    expect(await screen.findByText(mealOptions[0].name)).toBeTruthy();
    expect(screen.queryByText('Réservation confirmée')).toBeNull();
    expect(screen.queryByTestId('tab-meals-unread-dot')).toBeNull();

    const reservationTitles = screen.getAllByText(mealOptions[0].name);
    expect(reservationTitles.length).toBeGreaterThan(0);
  });
});
