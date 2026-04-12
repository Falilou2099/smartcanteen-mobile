import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { Button, Text, View } from 'react-native';

import { AppProvider, useAppContext } from '../context';
import { mealOptions, reservationDays, reservationSlots } from '../data/mock-data';
import { MOCK_API_DELAY_MS, resetMockApiState } from '../services/mockApi';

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

  it('prepends a newly created reservation and toggles the unread meals indicator until it is cleared', async () => {
    render(
      <AppProvider>
        <AppContextHarness />
      </AppProvider>,
    );

    const initialTopReservationId = screen.getByTestId('top-reservation-id').props.children;

    fireEvent.press(screen.getByText('submit reservation'));

    await flushMockApiDelay();

    expect(screen.getByTestId('top-reservation-name')).toHaveTextContent(mealOptions[0].name);
    expect(screen.getByTestId('top-reservation-id').props.children).not.toBe(initialTopReservationId);
    expect(screen.getByTestId('has-unread-meals')).toHaveTextContent('true');
    expect(screen.getByTestId('unread-meals-count')).toHaveTextContent('1');
    expect(screen.getByTestId('next-reservation-name')).toHaveTextContent(mealOptions[0].name);

    fireEvent.press(screen.getByText('clear unread meals'));

    expect(screen.getByTestId('has-unread-meals')).toHaveTextContent('false');
    expect(screen.getByTestId('unread-meals-count')).toHaveTextContent('0');
  });
});
