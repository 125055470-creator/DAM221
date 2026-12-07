import SolicitudesRecibidasScreen from "../../screens_copia/SolicitudesRecibidasScreen";
import { useLocalSearchParams } from 'expo-router';

export default function Solicitudes() {
  const { id, nombre } = useLocalSearchParams();

  return <SolicitudesRecibidasScreen id={id} nombre={nombre} />;
}
