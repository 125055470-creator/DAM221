
import React, { useState, useCallback } from 'react';
import { SafeAreaView, View, Text, Pressable, FlatList, StyleSheet } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { obtenerFavoritos, quitarFavorito } from '../services/favoritosService';

export default function FavoritosScreen({ id, nombre }) {

  const [favoritos, setFavoritos] = useState([]);
  const [mensaje, setMensaje] = useState('');

  useFocusEffect(
    useCallback(() => {
      cargarFavoritos();
    }, [id])
  );

  async function cargarFavoritos() {
    try {
      const datos = await obtenerFavoritos(id);
      setFavoritos(datos);
      setMensaje('');
    } catch (error) {
      setMensaje(error.message);
    }
  }

  async function quitar(servicioId) {
    try {
      await quitarFavorito(id, servicioId);
      await cargarFavoritos();
    } catch (error) {
      setMensaje(error.message);
    }
  }

  return (
    <SafeAreaView style={estilos.contenedor}>

      <View style={estilos.barraArriba}>
        <Text style={estilos.nombreApp}>Banco de Tiempo</Text>
        <Text style={estilos.creditos}>4 Créditos</Text>
      </View>

      <FlatList
        data={favoritos}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={estilos.contenido}

        ListHeaderComponent={
          <View>
            <Text style={estilos.titulo}>Servicios favoritos</Text>

            <Text style={estilos.subtitulo}>
              {favoritos.length} favoritos
            </Text>

            {mensaje !== '' && (
              <Text style={estilos.error}>{mensaje}</Text>
            )}
          </View>
        }

        ListEmptyComponent={
          <Text style={estilos.texto}>
            Todavía no tienes servicios favoritos.
          </Text>
        }

        renderItem={({ item }) => (
          <View style={estilos.tarjeta}>

            <View style={estilos.fila}>
              <Text style={estilos.categoria}>
                {item.categoria}
              </Text>
            </View>

            <Text style={estilos.tituloServicio}>
              {item.titulo}
            </Text>

            <Text style={estilos.textoChico}>
              Con {item.usuario}
            </Text>

            <View style={estilos.fila}>

              <Text style={estilos.duracion}>
                {item.duracion} h ({item.duracion} créditos)
              </Text>

              <View style={estilos.fila}>

                <Pressable
                  style={estilos.botonQuitar}
                  onPress={() => quitar(item.id)}
                >
                  <Text style={estilos.textoQuitar}>Quitar</Text>
                </Pressable>

                <Pressable
                  style={estilos.botonVer}
                  onPress={() => router.push({
                    pathname: '/solicitudIntercambio',
                    params: {
                      id,
                      nombre,
                      servicioId: item.id,
                      titulo: item.titulo,
                      usuario_id: item.usuario_id
                    }
                  })}
                >
                  <Text style={estilos.textoVer}>Ver detalles</Text>
                </Pressable>

              </View>
            </View>
          </View>
        )}
      />

    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: '#F4F8F7', paddingTop: 30 },
  barraArriba: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16 },
  nombreApp: { fontSize: 24, fontWeight: 'bold', color: '#006B49', paddingBottom: 20 },
  creditos: { backgroundColor: '#E6F4EE', color: '#006B49', fontWeight: 'bold', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, overflow: 'hidden' },
  contenido: { padding: 16 },
  etiquetaVerde: { fontSize: 11, fontWeight: 'bold', color: '#006B49' },
  titulo: { fontSize: 26, fontWeight: 'bold', color: '#0F172A', marginTop: 4 },
  texto: { fontSize: 14, color: '#334155', marginTop: 4 },
  subtitulo: { fontSize: 16, fontWeight: 'bold', color: '#0F172A', marginVertical: 14 },
  tarjeta: { backgroundColor: 'white', borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#E2E8F0' },
  fila: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  categoria: { fontSize: 11, fontWeight: 'bold', color: '#006B49' },
  tituloServicio: { fontSize: 17, fontWeight: 'bold', color: '#0F172A', marginVertical: 6 },
  textoChico: { fontSize: 12, color: '#64748B', marginBottom: 10 },
  duracion: { fontSize: 13, fontWeight: 'bold', color: '#006B49' },
  botonQuitar: { borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8, marginRight: 8 },
  textoQuitar: { fontSize: 12, color: '#334155', fontWeight: 'bold' },
  botonVer: { backgroundColor: '#006B49', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8 },
  textoVer: { fontSize: 12, color: 'white', fontWeight: 'bold' },
  error: { color: '#C62828', marginBottom: 10 },
});
