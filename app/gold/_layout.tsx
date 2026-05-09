import { Stack } from 'expo-router';

export default function GoldLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="buy" />
      <Stack.Screen name="confirm" />
      <Stack.Screen name="payment" />
      <Stack.Screen name="upi" />
      <Stack.Screen name="success" />
      <Stack.Screen name="balance" />
      <Stack.Screen name="history" />
    </Stack>
  );
}
