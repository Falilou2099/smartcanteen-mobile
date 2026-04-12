require('react-native-gesture-handler/jestSetup');
require('@testing-library/jest-native/extend-expect');

jest.mock('react-native-reanimated', () => require('react-native-reanimated/mock'));
jest.mock('expo-font', () => ({
  useFonts: jest.fn(),
}));
jest.mock('expo-status-bar', () => ({
  StatusBar: () => null,
}));
jest.mock('react-native-safe-area-context', () => {
  const React = require('react');
  const { View } = require('react-native');
  const zeroInsets = { top: 0, right: 0, bottom: 0, left: 0 };

  return {
    SafeAreaProvider: ({ children }) => <View>{children}</View>,
    SafeAreaView: ({ children, style }) => <View style={style}>{children}</View>,
    SafeAreaInsetsContext: React.createContext(zeroInsets),
    SafeAreaFrameContext: React.createContext({ x: 0, y: 0, width: 0, height: 0 }),
    initialWindowMetrics: {
      insets: zeroInsets,
      frame: { x: 0, y: 0, width: 0, height: 0 },
    },
    useSafeAreaInsets: () => zeroInsets,
  };
});
