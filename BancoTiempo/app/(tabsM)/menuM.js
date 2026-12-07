import MisHabilidadesScreen from '../../screens_copia/MisHabilidadesScreen';
import { useLocalSearchParams } from 'expo-router';

export default function MenuM() {
  const { id, nombre } = useLocalSearchParams();

  return <MisHabilidadesScreen id={id} nombre={nombre} />;
}