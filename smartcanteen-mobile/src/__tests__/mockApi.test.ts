import { act } from '@testing-library/react-native';

import { appScenarioFlags, mealOptions, reservationDays } from '../data/mock-data';
import {
  MOCK_API_DELAY_MS,
  getMeals,
  getProfileScreenData,
  getReservationOptions,
  resetMockApiState,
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

  it('rejects a profile detail lookup when the targeted profile detail screen is in error mode', async () => {
    appScenarioFlags.profileDetails.notifications = 'error';

    const request = getProfileScreenData('notifications');
    const assertion = expect(request).rejects.toThrow('notifications');

    await flushMockApiDelay();

    await assertion;
  });
});
