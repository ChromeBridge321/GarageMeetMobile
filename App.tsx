import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { PaperProvider, DefaultTheme } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { SearchScreen } from './src/screens/SearchScreen';
import { TestConnectionScreen } from './src/screens/TestConnectionScreen';

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#e74c3c',
    secondary: '#2c3e50',
    surface: '#ffffff',
    background: '#f5f5f5',
  },
};

export default function App() {
  // Cambiar entre TestConnectionScreen y SearchScreen para probar
  const showTestScreen = false; // Cambiar a false para usar la app normal

  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <StatusBar style="light" backgroundColor="#2c3e50" />
        {showTestScreen ? <TestConnectionScreen /> : <SearchScreen />}
        <Toast />
      </PaperProvider>
    </SafeAreaProvider>
  );
}
