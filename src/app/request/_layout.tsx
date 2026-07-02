import { Stack } from 'expo-router';

import { RequestProvider } from '@/features/request/RequestContext';

export default function RequestLayout() {
  return (
    <RequestProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </RequestProvider>
  );
}
