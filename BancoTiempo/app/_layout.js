import { Stack } from 'expo-router';

export default function RootLayout() {
  return(
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="registro" />
            <Stack.Screen name="loginA" />
            <Stack.Screen name="editarHabilidad" />
            <Stack.Screen name="publicarServicio" />
            <Stack.Screen name="solicitudIntercambio" />
            <Stack.Screen name="intercambio" />
        </Stack>
    );

  
}