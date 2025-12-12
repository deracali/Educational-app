// app/_layout.js
import { Stack } from "expo-router";

const AppLayout = () => (
  <Stack
    initialRouteName="index"
    screenOptions={{ headerShown: false }}
  >
    {/* Public Screens */}
    <Stack.Screen name="index" />
    <Stack.Screen name="auth/google-auth" />
    <Stack.Screen name="auth/signin" />
    <Stack.Screen name="auth/signup" />
    <Stack.Screen name="auth/fill-details" />
      <Stack.Screen name="auth/create-pin" />
      <Stack.Screen name="auth/biometrics" />
          <Stack.Screen name="auth/forgot-password" />
            <Stack.Screen name="auth/verification-code" />
              <Stack.Screen name="auth/change-password" />
    {/* Protected Screens */}

  </Stack>
);

export default AppLayout;
