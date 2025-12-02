import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen
        name="ai-screen"
        options={{
          headerShown: false, // Changed to false kasi may custom header na tayo
          title: 'AI Screen',
        }}
      />
    </Stack>
  );
}