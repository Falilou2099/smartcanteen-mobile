require('react-native-gesture-handler/jestSetup');
require('@testing-library/jest-native/extend-expect');

jest.mock('react-native-reanimated', () => require('react-native-reanimated/mock'));
jest.mock('expo-font', () => ({
  useFonts: () => [true, null],
}));
jest.mock('expo-status-bar', () => ({
  StatusBar: () => null,
}));
