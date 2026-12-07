import { Tabs } from 'expo-router';
import BarraInferior from '../../components/BarraInferior';

export default function LayoutTabs() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={() => <BarraInferior tipo="admin" />}
    >
      <Tabs.Screen name="menuA" />
      <Tabs.Screen name="categorias" />
      <Tabs.Screen name="supervision" />
      <Tabs.Screen name="reportes" />
      <Tabs.Screen name="agregar" />
      <Tabs.Screen name="superAdmin" />
    </Tabs>
  );
}