
import FavoritosScreen from "../../screens_copia/FavoritosScreen";
import { useLocalSearchParams } from 'expo-router';

export default function Favoritos() {
  const { id, nombre } = useLocalSearchParams();

  return <FavoritosScreen id={id} nombre={nombre} />;
}
