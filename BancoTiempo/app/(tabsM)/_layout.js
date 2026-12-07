import { Tabs } from 'expo-router';
import BarraInferior from '../../components/BarraInferior';

export default function LayoutTabs() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={() => <BarraInferior tipo="miembro" />}
    >
      <Tabs.Screen name="menuM" />
      <Tabs.Screen name="servicios" />
      <Tabs.Screen name="favoritos" />
      <Tabs.Screen name="solicitudes" />
      <Tabs.Screen name="creditos" />
      <Tabs.Screen name="calificaciones" />
      
    </Tabs>
  );
}