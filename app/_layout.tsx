// app/_layout.tsx
import React from 'react';
import { Stack } from 'expo-router';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Stack>
        <Stack.Screen name="index" options={{ title: '📹 Netify' }} />
        <Stack.Screen name="detail/[id]" options={{ title: 'Film Detayı' }} />
        <Stack.Screen name="new" options={{ title: 'Yeni Film Ekle' }} />
        <Stack.Screen name="edit/[id]" options={{ title: 'Filmi Düzenle' }} />
      </Stack>
    </QueryClientProvider>
  );
}
