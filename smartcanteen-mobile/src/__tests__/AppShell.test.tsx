import { fireEvent, render, screen } from '@testing-library/react-native';
import { useFonts } from 'expo-font';
import AppShell from '../AppShell';

jest.mock('expo-font', () => ({
  useFonts: jest.fn(),
}));

const mockedUseFonts = useFonts as jest.MockedFunction<typeof useFonts>;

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

    expect(await screen.findByText('Accueil')).toBeTruthy();
  });

  it('renders the four main tabs in French through the real navigator tree', async () => {
    mockedUseFonts.mockReturnValue([true, null]);

    render(<AppShell />);

    expect(await screen.findByText('Accueil')).toBeTruthy();
    expect(screen.getByText('Réserver')).toBeTruthy();
    expect(screen.getByText('Mes repas')).toBeTruthy();
    expect(screen.getByText('Profil')).toBeTruthy();
  });

  it('navigates from the profile home screen to a nested detail screen', async () => {
    mockedUseFonts.mockReturnValue([true, null]);

    render(<AppShell />);

    fireEvent.press(await screen.findByText('Profil'));
    fireEvent.press(await screen.findByText('Informations personnelles'));

    expect(await screen.findByText('Détails du compte, de l\'identité et des coordonnées.')).toBeTruthy();
  });

  it('opens another reachable profile placeholder route from the menu', async () => {
    mockedUseFonts.mockReturnValue([true, null]);

    render(<AppShell />);

    fireEvent.press(await screen.findByText('Profil'));
    fireEvent.press(await screen.findByText('À propos'));

    expect(await screen.findByText("Informations produit et version de l'application.")).toBeTruthy();
  });
});
