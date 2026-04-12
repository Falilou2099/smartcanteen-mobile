module.exports = {
  preset: 'jest-expo',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testPathIgnorePatterns: ['/node_modules/', '/android/', '/ios/'],
  transformIgnorePatterns: [
    'node_modules/(?!(jest-?react-native|@react-native(-community)?|@react-navigation|expo(nent)?|@expo(nent)?/.*|react-native|react-clone-referenced-element|@expo-google-fonts/.*))',
  ],
};
