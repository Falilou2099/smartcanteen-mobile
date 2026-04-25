import { fireEvent, render, screen } from '@testing-library/react-native';
import { useFonts } from 'expo-font';
import AppShell from '../AppShell';
import { userProfile } from '../data/mock-data';

jest.mock('expo-font', () => ({
  useFonts: jest.fn(),
}));

const mockedUseFonts = useFonts as jest.MockedFunction<typeof useFonts>;

async function signInThroughLogin() {
  fireEvent.changeText(await screen.findByPlaceholderText('Adresse e-mail'), userProfile.email);
  fireEvent.changeText(screen.getByPlaceholderText('Mot de passe'), 'ChangeMe123!');
  fireEvent.press(screen.getByText('Se connecter'));
}

describe('App shell', () => {
  beforeEach(() => {
    mockedUseFonts.mockReset();
  });

  it('shows a loading fallback while fonts are loading', () => {
    mockedUseFonts.mockReturnValue([false, null]);

    render(<AppShell />);

    expect(screen.getByText('Chargement de SmartCanteen')).toBeTruthy();
  });

  it('shows a recovery UI when fonts fail to load and still allows continuing', async () => {
    mockedUseFonts.mockReturnValue([false, new Error('font load failed')]);

    render(<AppShell />);

    expect(
      screen.getByText("Les polices n'ont pas pu être chargées."),
    ).toBeTruthy();

    fireEvent.press(screen.getByText('Continuer sans les polices'));

    expect(await screen.findByText('Bienvenue sur SmartCanteen')).toBeTruthy();
  });

  it('redirects to the login screen when no session is available', async () => {
    mockedUseFonts.mockReturnValue([true, null]);

    render(<AppShell />);

    expect(await screen.findByText('Bienvenue sur SmartCanteen')).toBeTruthy();
    expect(screen.getByText('Se connecter')).toBeTruthy();
  });

  it('renders the four main tabs in French after a successful login', async () => {
    mockedUseFonts.mockReturnValue([true, null]);

    render(<AppShell />);

    await signInThroughLogin();

    expect(await screen.findByText('Accueil')).toBeTruthy();
    expect(screen.getByText('Réserver')).toBeTruthy();
    expect(screen.getByText('Mes repas')).toBeTruthy();
    expect(screen.getByText('Profil')).toBeTruthy();
  });

  it('navigates from the profile home screen to a nested detail screen', async () => {
    mockedUseFonts.mockReturnValue([true, null]);

    render(<AppShell />);

    await signInThroughLogin();
    fireEvent.press(await screen.findByText('Profil'));
    fireEvent.press(await screen.findByText('Allergènes & régimes'));

    expect(await screen.findByText('Allergies déclarées')).toBeTruthy();
  });

  it('opens another reachable profile placeholder route from the menu', async () => {
    mockedUseFonts.mockReturnValue([true, null]);

    render(<AppShell />);

    await signInThroughLogin();
    fireEvent.press(await screen.findByText('Profil'));
    fireEvent.press(await screen.findByText("Conditions d'utilisation"));

    expect(await screen.findByText('Confidentialité')).toBeTruthy();
  });
});
