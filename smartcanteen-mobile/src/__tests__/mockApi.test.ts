import { act } from '@testing-library/react-native';

import { appScenarioFlags, mealOptions, reservationDays, reservationSlots } from '../data/mock-data';
import {
  MOCK_API_DELAY_MS,
  clearUnreadReservations,
  getHomeSummary,
  getMeals,
  getProfile,
  getProfileScreenData,
  getReservationOptions,
  resetMockApiState,
  submitReservation,
} from '../services/mockApi';

const defaultScenarioFlags = JSON.parse(JSON.stringify(appScenarioFlags));

async function flushMockApiDelay() {
  await act(async () => {
    jest.advanceTimersByTime(MOCK_API_DELAY_MS);
    await Promise.resolve();
  });
}

describe('mockApi', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    resetMockApiState();
    Object.assign(appScenarioFlags, JSON.parse(JSON.stringify(defaultScenarioFlags)));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('returns deterministic reservation options when the reserve screen scenario is success', async () => {
    const request = getReservationOptions();

    await flushMockApiDelay();

    await expect(request).resolves.toMatchObject({
      days: expect.arrayContaining([
        expect.objectContaining({
          id: reservationDays[0].id,
        }),
      ]),
      mealOptions: expect.arrayContaining([
        expect.objectContaining({
          id: mealOptions[0].id,
        }),
      ]),
    });
  });

  it('returns an empty meals list when the meals screen scenario is empty', async () => {
    appScenarioFlags.meals = 'empty';

    const request = getMeals({ category: 'all' });

    await flushMockApiDelay();

    await expect(request).resolves.toEqual([]);
  });

  it('keeps the async meals read path aligned with submitted reservations and unread clearing', async () => {
    const submitRequest = submitReservation({
      dayId: reservationDays[0].id,
      slotId: reservationSlots[0].id,
      mealOptionId: mealOptions[0].id,
    });

    await flushMockApiDelay();
    const createdReservation = await submitRequest;

    const mealsAfterSubmitRequest = getMeals({ category: 'all' });

    await flushMockApiDelay();

    await expect(mealsAfterSubmitRequest).resolves.toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: createdReservation.id,
          isUnread: true,
        }),
      ]),
    );

    const clearRequest = clearUnreadReservations();

    await flushMockApiDelay();
    await clearRequest;

    const unreadMealsRequest = getMeals({ category: 'unread' });
    const allMealsAfterClearRequest = getMeals({ category: 'all' });

    await flushMockApiDelay();

    await expect(unreadMealsRequest).resolves.toEqual([]);
    await expect(allMealsAfterClearRequest).resolves.toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: createdReservation.id,
          isUnread: false,
        }),
      ]),
    );
  });

  it('orders nextReservation by day and slot time, not by day alone', async () => {
    const firstSubmit = submitReservation({
      dayId: reservationDays[1].id,
      slotId: reservationSlots[2].id,
      mealOptionId: mealOptions[1].id,
    });

    await flushMockApiDelay();
    await firstSubmit;

    const secondSubmit = submitReservation({
      dayId: reservationDays[1].id,
      slotId: reservationSlots[0].id,
      mealOptionId: mealOptions[0].id,
    });

    await flushMockApiDelay();
    await secondSubmit;

    const summaryRequest = getHomeSummary();

    await flushMockApiDelay();

    await expect(summaryRequest).resolves.toMatchObject({
      nextReservation: expect.objectContaining({
        day: expect.objectContaining({ id: reservationDays[1].id }),
        slot: expect.objectContaining({ id: reservationSlots[0].id }),
      }),
    });
  });

  it('returns cloned profile success data so callers cannot mutate shared fixtures', async () => {
    const profileRequest = getProfile();

    await flushMockApiDelay();

    const profile = await profileRequest;
    profile.fullName = 'Mutated Name';
    profile.stats[0].value = '999';

    const profileDetailRequest = getProfileScreenData('allergensAndDiets');

    await flushMockApiDelay();

    const profileDetail = await profileDetailRequest;
    profileDetail.sections[0].items[0].value = 'Mutated Detail';

    const freshProfileRequest = getProfile();
    const freshProfileDetailRequest = getProfileScreenData('allergensAndDiets');

    await flushMockApiDelay();

    const freshProfile = await freshProfileRequest;
    const freshProfileDetail = await freshProfileDetailRequest;

    expect(freshProfile.fullName).toBe('Jeanne Diallo');
    expect(freshProfile.stats[0]?.value).toBe('47');
    expect(freshProfileDetail.sections[0]?.items[0]?.value).toBe('Végétarien');
  });

  it('rejects a profile detail lookup when the targeted profile detail screen is in error mode', async () => {
    appScenarioFlags.profileDetails.notifications = 'error';

    const request = getProfileScreenData('notifications');
    const assertion = expect(request).rejects.toThrow('notifications');

    await flushMockApiDelay();

    await assertion;
  });
});
