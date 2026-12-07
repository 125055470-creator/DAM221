
import CarteraScreen from "../../screens_copia/CarteraScreen";
import { useLocalSearchParams } from 'expo-router';

export default function Creditos() {

  const { id, nombre } = useLocalSearchParams();

  return <CarteraScreen id={id} nombre={nombre} />;
}
