import React from 'react';
import { SafeAreaView, View, Text, FlatList, StyleSheet, ScrollView, Pressable } from 'react-native';
import { router } from 'expo-router';


const calificaciones = [
  { id: '1', usuario: 'Carlos Méndez', servicio: 'Clases de Guitarra Española', estrellas: '★★★★★', comentario: 'Excelente experiencia, muy paciente y puntual.', fecha: '12 Nov 2026' },
  { id: '2', usuario: 'Lucía Gómez', servicio: 'Clases de Guitarra Española', estrellas: '★★★★☆', comentario: 'Muy buena clase, solo faltó un poco más de tiempo.', fecha: '03 Nov 2026' },
  { id: '3', usuario: 'Marcos Ruiz', servicio: 'Acompañamiento en Trámites', estrellas: '★★★★★', comentario: 'Me ayudó muchísimo, gracias.', fecha: '28 Oct 2026' },
];

export default function MisCalificacionesScreen() {
  return (
    <SafeAreaView style={estilos.contenedor}>
      <View style={estilos.barraArriba}>
        <Text style={estilos.nombreApp}>Banco de Tiempo</Text>
        <Pressable style={estilos.botonCerrar} onPress={() => router.replace('/menuM')}>
          <Text>x</Text>
        </Pressable>
      </View>

      <FlatList
        data={calificaciones}
        keyExtractor={(item) => item.id}
        contentContainerStyle={estilos.contenido}
        ListHeaderComponent={
          <View>
            <Text style={estilos.etiquetaVerde}>REPUTACIÓN</Text>
            <Text style={estilos.titulo}>Mis calificaciones</Text>

            <View style={estilos.resumen}>
              <Text style={estilos.promedio}>4.7</Text>
              <Text style={estilos.estrellasGrandes}>★★★★★</Text>
            </View>

            <Text style={estilos.subtitulo}>Comentarios recibidos</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={estilos.tarjeta}>
            <View style={estilos.fila}>
              <Text style={estilos.nombre}>{item.usuario}</Text>
              <Text style={estilos.estrellas}>{item.estrellas}</Text>
            </View>
            <Text style={estilos.servicio}>{item.servicio}</Text>
            <Text style={estilos.comentario}>{item.comentario}</Text>
            <Text style={estilos.textoChico}>{item.fecha}</Text>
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
  resumen: { backgroundColor: 'white', borderRadius: 16, padding: 20, marginTop: 14, alignItems: 'center', borderWidth: 1, borderColor: '#E2E8F0' },
  promedio: { fontSize: 44, fontWeight: 'bold', color: '#006B49' },
  estrellasGrandes: { fontSize: 28, color: '#e8ca51' },
  subtitulo: { fontSize: 16, fontWeight: 'bold', color: '#0F172A', marginVertical: 14 },
  tarjeta: { backgroundColor: 'white', borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#E2E8F0' },
  fila: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  nombre: { fontSize: 16, fontWeight: 'bold', color: '#0F172A' },
  estrellas: { fontSize: 16, color: '#e8ca51' },
  servicio: { fontSize: 12, fontWeight: 'bold', color: '#006B49', marginTop: 4 },
  comentario: { fontSize: 14, color: '#334155', marginVertical: 8 },
  textoChico: { fontSize: 12, color: '#64748B' },
  botonCerrar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#a0bdaa',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
