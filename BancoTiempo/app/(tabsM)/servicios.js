import ServiciosScreen from "../../screens_copia/ServiciosScreen";
import { useLocalSearchParams } from 'expo-router';

export default function Servicios() {
  const { id, nombre } = useLocalSearchParams();

  return <ServiciosScreen id={id} nombre={nombre} />;
}
