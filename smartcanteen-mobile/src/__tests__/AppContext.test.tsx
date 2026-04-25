import { act, fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { Button, Text, View } from 'react-native';

import { AppProvider, useAppContext } from '../context';
import { mealOptions, reservationDays, reservationSlots, userProfile } from '../data/mock-data';
import { MOCK_API_DELAY_MS, getMeals, resetMockApiState } from '../services/mockApi';

async function flushMockApiDelay() {
  await act(async () => {
    jest.advanceTimersByTime(MOCK_API_DELAY_MS);
    await Promise.resolve();
  });
}

function AppContextHarness() {
  const {
    hasUnreadMeals,
    homeSummaryState,
    reservations,
    submitReservation,
    clearUnreadMeals,
    unreadReservationsCount,
    reservationOptionsState,
    profileState,
    authState,
    signIn,
    signOut,
  } = useAppContext();

  return (
    <View>
      <Text testID="top-reservation-name">{reservations[0]?.meal.name ?? 'none'}</Text>
      <Text testID="top-reservation-id">{reservations[0]?.id ?? 'none'}</Text>
      <Text testID="has-unread-meals">{String(hasUnreadMeals)}</Text>
      <Text testID="unread-meals-count">{String(unreadReservationsCount)}</Text>
      <Text testID="next-reservation-name">
        {homeSummaryState.data?.nextReservation?.meal.name ?? 'none'}
      </Text>
      <Text testID="home-status">{homeSummaryState.status}</Text>
      <Text testID="reservation-options-status">{reservationOptionsState.status}</Text>
      <Text testID="profile-status">{profileState.status}</Text>
      <Text testID="auth-status">{authState.status}</Text>
      <Text testID="auth-email">{authState.data?.email ?? 'none'}</Text>
      <Button
        title="sign in"
        onPress={() =>
          void signIn({
            email: userProfile.email,
            password: 'ChangeMe123!',
          })
        }
      />
      <Button title="sign out" onPress={signOut} />
      <Button
        title="submit reservation"
        onPress={() =>
          void submitReservation({
            dayId: reservationDays[0].id,
            slotId: reservationSlots[0].id,
            mealOptionId: mealOptions[0].id,
          })
        }
      />
      <Button title="clear unread meals" onPress={clearUnreadMeals} />
    </View>
  );
}

describe('AppContext', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    resetMockApiState();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('starts unauthenticated and hydrates business state after sign in', async () => {
    render(
      <AppProvider>
        <AppContextHarness />
      </AppProvider>,
    );

    expect(screen.getByTestId('auth-status')).toHaveTextContent('empty');
    expect(screen.getByTestId('auth-email')).toHaveTextContent('none');

    fireEvent.press(screen.getByText('sign in'));
    await flushMockApiDelay();
    await flushMockApiDelay();

    await waitFor(() => {
      expect(screen.getByTestId('auth-status')).toHaveTextContent('success');
      expect(screen.getByTestId('auth-email')).toHaveTextContent(userProfile.email);
      expect(screen.getByTestId('home-status')).toHaveTextContent('success');
      expect(screen.getByTestId('reservation-options-status')).toHaveTextContent('success');
      expect(screen.getByTestId('profile-status')).toHaveTextContent('success');
    });
  });

  it('prepends a newly created reservation and keeps async meals reads consistent when unread is cleared', async () => {
    render(
      <AppProvider>
        <AppContextHarness />
      </AppProvider>,
    );

    fireEvent.press(screen.getByText('sign in'));
    await flushMockApiDelay();
    await flushMockApiDelay();

    const initialTopReservationId = screen.getByTestId('top-reservation-id').props.children;

    fireEvent.press(screen.getByText('submit reservation'));

    await flushMockApiDelay();

    expect(screen.getByTestId('top-reservation-name')).toHaveTextContent(mealOptions[0].name);
    expect(screen.getByTestId('top-reservation-id').props.children).not.toBe(initialTopReservationId);
    expect(screen.getByTestId('has-unread-meals')).toHaveTextContent('true');
    expect(screen.getByTestId('unread-meals-count')).toHaveTextContent('1');
    expect(screen.getByTestId('next-reservation-name')).toHaveTextContent(mealOptions[0].name);

    const mealsAfterSubmitRequest = getMeals({ category: 'all' });

    await flushMockApiDelay();

    await expect(mealsAfterSubmitRequest).resolves.toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: screen.getByTestId('top-reservation-id').props.children,
          isUnread: true,
        }),
      ]),
    );

    fireEvent.press(screen.getByText('clear unread meals'));

    const unreadMealsRequest = getMeals({ category: 'unread' });

    await flushMockApiDelay();

    expect(screen.getByTestId('has-unread-meals')).toHaveTextContent('false');
    expect(screen.getByTestId('unread-meals-count')).toHaveTextContent('0');
    await expect(unreadMealsRequest).resolves.toEqual([]);
  });

  it('throws when useAppContext is called outside the provider', () => {
    function BrokenConsumer() {
      useAppContext();
      return null;
    }

    expect(() => render(<BrokenConsumer />)).toThrow('AppProvider');
  });

  it('returns to an unauthenticated state when signOut is called', async () => {
    render(
      <AppProvider>
        <AppContextHarness />
      </AppProvider>,
    );

    fireEvent.press(screen.getByText('sign in'));
    await flushMockApiDelay();
    await flushMockApiDelay();

    fireEvent.press(screen.getByText('sign out'));

    expect(screen.getByTestId('auth-status')).toHaveTextContent('empty');
    expect(screen.getByTestId('auth-email')).toHaveTextContent('none');
  });
});
