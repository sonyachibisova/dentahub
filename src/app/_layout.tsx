import '@/global.css';

import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { PatientProfileProvider } from '@/features/profile/PatientProfileContext';
import { ScheduleProvider } from '@/features/schedule/ScheduleContext';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ScheduleProvider>
          <PatientProfileProvider>
            <Stack screenOptions={{ headerShown: false }} />
          </PatientProfileProvider>
        </ScheduleProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
