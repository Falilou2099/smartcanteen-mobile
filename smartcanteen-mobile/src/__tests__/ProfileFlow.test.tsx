import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { useFonts } from 'expo-font';

import AppShell from '../AppShell';
import { appScenarioFlags, userProfile } from '../data/mock-data';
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

describe('SmartCanteen profile flow', () => {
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

  it('renders the profile home success state with stats, menu items, and logout action', async () => {
    render(<AppShell />);

    await loginAndHydrateApp();

    fireEvent.press(await screen.findByText('Profil'));

    expect(await screen.findByText('Jeanne Diallo')).toBeTruthy();
    expect(screen.getByText('Repas ce mois')).toBeTruthy();
    expect(screen.getByText('Présence')).toBeTruthy();
    expect(screen.getByText('Repas sauvés')).toBeTruthy();
    expect(screen.getByText('Allergènes & régimes')).toBeTruthy();
    expect(screen.getByText('Notifications')).toBeTruthy();
    expect(screen.getByText('Paiement')).toBeTruthy();
    expect(screen.getByText('Aide & FAQ')).toBeTruthy();
    expect(screen.getByText("Conditions d'utilisation")).toBeTruthy();
    expect(screen.getByText('Se déconnecter')).toBeTruthy();
  });

  it('shows the profile home loading state before the shared profile data hydrates', async () => {
    render(<AppShell />);

    fireEvent.changeText(await screen.findByPlaceholderText('Adresse e-mail'), userProfile.email);
    fireEvent.changeText(screen.getByPlaceholderText('Mot de passe'), 'ChangeMe123!');
    fireEvent.press(screen.getByText('Se connecter'));
    fireEvent.press(await screen.findByText('Profil'));

    expect(screen.getByText('Chargement de votre profil')).toBeTruthy();
  });

  it('shows the profile home empty state when the scenario flag demands it', async () => {
    appScenarioFlags.profile = 'empty';

    render(<AppShell />);

    await loginAndHydrateApp();

    fireEvent.press(await screen.findByText('Profil'));

    expect(await screen.findByText('Aucun profil disponible')).toBeTruthy();
    expect(screen.getByText('Réessayer')).toBeTruthy();
  });

  it('shows the profile home error state when the scenario flag demands it', async () => {
    appScenarioFlags.profile = 'error';

    render(<AppShell />);

    await loginAndHydrateApp();

    fireEvent.press(await screen.findByText('Profil'));

    expect(await screen.findByText('Impossible de charger le profil')).toBeTruthy();
    expect(screen.getByText('Réessayer')).toBeTruthy();
  });

  it.each([
    ['Allergènes & régimes', 'Allergies déclarées'],
    ['Notifications', 'Choisissez comment SmartCanteen vous contacte.'],
    ['Paiement', 'Portefeuille SmartCanteen'],
    ['Aide & FAQ', 'support@smartcanteen.test'],
    ["Conditions d'utilisation", 'Confidentialité'],
  ])('navigates from the profile home screen to %s', async (menuLabel, detailContent) => {
    render(<AppShell />);

    await loginAndHydrateApp();

    fireEvent.press(await screen.findByText('Profil'));
    fireEvent.press(screen.getByText(menuLabel));

    await flushMockApiDelay();

    expect(await screen.findByText(detailContent)).toBeTruthy();
  });

  it('shows the detail loading state before a profile screen hydrates', async () => {
    render(<AppShell />);

    await loginAndHydrateApp();

    fireEvent.press(await screen.findByText('Profil'));
    fireEvent.press(screen.getByText('Notifications'));

    expect(screen.getByText('Chargement de la rubrique')).toBeTruthy();
  });

  it('shows the detail empty state through the shared async layer', async () => {
    appScenarioFlags.profileDetails.notifications = 'empty';

    render(<AppShell />);

    await loginAndHydrateApp();

    fireEvent.press(await screen.findByText('Profil'));
    fireEvent.press(screen.getByText('Notifications'));

    await flushMockApiDelay();

    expect(await screen.findByText('Aucun réglage disponible')).toBeTruthy();
    expect(screen.getByText('Réessayer')).toBeTruthy();
  });

  it('retries from a detail empty state back to success', async () => {
    appScenarioFlags.profileDetails.notifications = 'empty';

    render(<AppShell />);

    await loginAndHydrateApp();

    fireEvent.press(await screen.findByText('Profil'));
    fireEvent.press(screen.getByText('Notifications'));

    await flushMockApiDelay();

    expect(await screen.findByText('Aucun réglage disponible')).toBeTruthy();

    appScenarioFlags.profileDetails.notifications = 'success';
    fireEvent.press(screen.getByText('Réessayer'));

    await flushMockApiDelay();

    expect(await screen.findByText('Réglages actifs')).toBeTruthy();
    expect(screen.getByText('Ouverture des réservations')).toBeTruthy();
  });

  it('shows the detail error state through the shared async layer', async () => {
    appScenarioFlags.profileDetails.notifications = 'error';

    render(<AppShell />);

    await loginAndHydrateApp();

    fireEvent.press(await screen.findByText('Profil'));
    fireEvent.press(screen.getByText('Notifications'));

    await flushMockApiDelay();

    expect(await screen.findByText('Impossible de charger cette rubrique')).toBeTruthy();
    expect(screen.getByText('Réessayer')).toBeTruthy();
  });

  it('retries from a detail error state back to success', async () => {
    appScenarioFlags.profileDetails.notifications = 'error';

    render(<AppShell />);

    await loginAndHydrateApp();

    fireEvent.press(await screen.findByText('Profil'));
    fireEvent.press(screen.getByText('Notifications'));

    await flushMockApiDelay();

    expect(await screen.findByText('Impossible de charger cette rubrique')).toBeTruthy();

    appScenarioFlags.profileDetails.notifications = 'success';
    fireEvent.press(screen.getByText('Réessayer'));

    await flushMockApiDelay();

    expect(await screen.findByText('Réglages actifs')).toBeTruthy();
    expect(screen.getByText('Récapitulatif hebdomadaire')).toBeTruthy();
  });

  it('toggles a notification setting locally on the notifications detail screen', async () => {
    render(<AppShell />);

    await loginAndHydrateApp();

    fireEvent.press(await screen.findByText('Profil'));
    fireEvent.press(screen.getByText('Notifications'));

    await flushMockApiDelay();

    const weeklyDigestToggle = screen.getByTestId('notification-switch-notif-weekly-digest');

    expect(weeklyDigestToggle).toHaveAccessibilityState({ checked: false });

    fireEvent.press(weeklyDigestToggle);

    expect(weeklyDigestToggle).toHaveAccessibilityState({ checked: true });
  });

  it('renders payment methods through the specialized payment renderer', async () => {
    render(<AppShell />);

    await loginAndHydrateApp();

    fireEvent.press(await screen.findByText('Profil'));
    fireEvent.press(screen.getByText('Paiement'));

    await flushMockApiDelay();

    expect(await screen.findByText('Moyens enregistrés')).toBeTruthy();
    expect(screen.getByText('Visa •••• 0428')).toBeTruthy();
    expect(screen.getByText('Badge •••• 3021')).toBeTruthy();
    expect(screen.getByText('Principale')).toBeTruthy();
  });

  it('renders FAQ items through the specialized help renderer', async () => {
    render(<AppShell />);

    await loginAndHydrateApp();

    fireEvent.press(await screen.findByText('Profil'));
    fireEvent.press(screen.getByText('Aide & FAQ'));

    await flushMockApiDelay();

    expect(await screen.findByText('Questions fréquentes')).toBeTruthy();
    expect(screen.getByText('Puis-je modifier une réservation après validation ?')).toBeTruthy();
    expect(screen.getByText('Qui contacter pour un problème de paiement ?')).toBeTruthy();
  });

  it('renders legal sections through the specialized terms renderer', async () => {
    render(<AppShell />);

    await loginAndHydrateApp();

    fireEvent.press(await screen.findByText('Profil'));
    fireEvent.press(screen.getByText("Conditions d'utilisation"));

    await flushMockApiDelay();

    expect(await screen.findByText('Mentions essentielles')).toBeTruthy();
    expect(screen.getByText('Conditions de réservation')).toBeTruthy();
    expect(screen.getByText('Responsabilité')).toBeTruthy();
  });

  it('logs out and redirects back to the login screen', async () => {
    render(<AppShell />);

    await loginAndHydrateApp();

    fireEvent.press(await screen.findByText('Profil'));
    fireEvent.press(screen.getByText('Se déconnecter'));

    expect(await screen.findByText('Bienvenue sur SmartCanteen')).toBeTruthy();
    expect(screen.getByText('Se connecter')).toBeTruthy();
  });
});
