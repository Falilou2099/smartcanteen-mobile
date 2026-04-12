import type { ReactNode } from 'react';
import { render, screen } from '@testing-library/react-native';
import App from '../../App';

jest.mock('@react-navigation/native', () => ({
  NavigationContainer: ({ children }: { children: ReactNode }) => children,
}));

jest.mock('@react-navigation/bottom-tabs', () => {
  const React = require('react');
  const { Text, View } = require('react-native');

  return {
    createBottomTabNavigator: () => ({
      Navigator: ({ children }: { children: ReactNode }) => {
        const screens = React.Children.toArray(children);

        return (
          <View>
            {screens.map((screen: any, index: number) => {
              const { options, name, component: Component, children: renderChildren } = screen.props;
              const label = options?.tabBarLabel ?? name;
              const content = Component
                ? React.createElement(Component)
                : typeof renderChildren === 'function'
                  ? renderChildren({})
                  : null;

              return (
                <View key={name ?? index}>
                  <Text>{label}</Text>
                  {content}
                </View>
              );
            })}
          </View>
        );
      },
      Screen: () => null,
    }),
  };
});

jest.mock('@react-navigation/native-stack', () => ({
  createNativeStackNavigator: () => ({
    Navigator: () => null,
    Screen: () => null,
  }),
}));

jest.mock('react-native-gesture-handler', () => {
  const { View } = require('react-native');

  return {
    GestureHandlerRootView: ({ children, style }: { children: ReactNode; style?: object }) => (
      <View style={style}>{children}</View>
    ),
  };
});

jest.mock('react-native-safe-area-context', () => {
  const { View } = require('react-native');

  return {
    SafeAreaProvider: ({ children }: { children: ReactNode }) => <View>{children}</View>,
    SafeAreaView: ({ children, style }: { children: ReactNode; style?: object }) => (
      <View style={style}>{children}</View>
    ),
  };
});

describe('App shell', () => {
  it('renders the four main tabs in French', () => {
    render(<App />);

    expect(screen.getByText('Accueil')).toBeTruthy();
    expect(screen.getByText('Réserver')).toBeTruthy();
    expect(screen.getByText('Mes repas')).toBeTruthy();
    expect(screen.getByText('Profil')).toBeTruthy();
  });
});
