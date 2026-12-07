import React from 'react';
import { SafeAreaView, View, Text, TextInput, Pressable, Switch, FlatList, StyleSheet } from 'react-native';
import { router } from 'expo-router';

const usuarios = [
  { id: '1', nombre: 'Elena Morales', correo: 'elena@correo.com', creditos: '12.5', activo: true },
  { id: '2', nombre: 'Carlos Méndez', correo: 'carlos@correo.com', creditos: '4.0', activo: true },
  { id: '3', nombre: 'Lucía Gómez', correo: 'lucia@correo.com', creditos: '7.0', activo: true },
  { id: '4', nombre: 'Marcos Ruiz', correo: 'marcos@correo.com', creditos: '0.5', activo: false },
];

export default function AdminUsuariosScreen() {
  return (
    <SafeAreaView style={estilos.contenedor}>
      <View style={estilos.barraArriba}>
        <Text style={estilos.nombreApp}>Banco de Tiempo</Text>
        <Text style={estilos.admin}>ADMIN</Text>
      </View>

      <FlatList
        data={usuarios}
        keyExtractor={(item) => item.id}
        contentContainerStyle={estilos.contenido}
        ListHeaderComponent={
          <View>
            <View style={estilos.fila}>
              <Text style={estilos.titulo}>Usuarios</Text>
              <Pressable style={estilos.botonCrear}>
                <Text style={estilos.textoCrear}>+ Nuevo</Text>
              </Pressable>
            </View>
            <TextInput style={estilos.buscador} placeholder="Buscar por nombre o correo" />
            <Text style={estilos.textoChico}>854 miembros registrados</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={estilos.tarjeta}>
            <View style={estilos.fila}>
              <View>
                <Text style={estilos.nombre}>{item.nombre}</Text>
                <Text style={estilos.textoChico}>{item.correo}</Text>
              </View>
              <Text style={estilos.saldo}>{item.creditos} h</Text>
            </View>
            <View style={estilos.fila}>
              <View style={estilos.fila}>
                <Text style={estilos.textoChico}>{item.activo ? 'Activo ' : 'Suspendido '}</Text>
                <Switch value={item.activo} trackColor={{ true: '#006B49' }} />
              </View>
              <View style={estilos.fila}>
                <Pressable style={estilos.botonEditar}>
                  <Text style={estilos.textoEditar}>Editar</Text>
                </Pressable>
                <Pressable style={estilos.botonEliminar}>
                  <Text style={estilos.textoEliminar}>Eliminar</Text>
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
  admin: { backgroundColor: '#E8EBFA', color: '#3F4C8F', fontWeight: 'bold', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, overflow: 'hidden' },
  contenido: { padding: 16 },
  fila: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  titulo: { fontSize: 26, fontWeight: 'bold', color: '#0F172A' },
  botonCrear: { backgroundColor: '#3F4C8F', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8 },
  textoCrear: { color: 'white', fontWeight: 'bold', fontSize: 13 },
  buscador: { backgroundColor: 'white', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, padding: 12, marginVertical: 14 },
  textoChico: { fontSize: 12, color: '#64748B', marginBottom: 10 },
  tarjeta: { backgroundColor: 'white', borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#E2E8F0' },
  nombre: { fontSize: 16, fontWeight: 'bold', color: '#0F172A' },
  saldo: { fontSize: 14, fontWeight: 'bold', color: '#006B49' },
  botonEditar: { borderWidth: 1, borderColor: '#3F4C8F', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7, marginRight: 8 },
  textoEditar: { color: '#3F4C8F', fontWeight: 'bold', fontSize: 12 },
  botonEliminar: { backgroundColor: '#FDECEA', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7 },
  textoEliminar: { color: '#B3261E', fontWeight: 'bold', fontSize: 12 },
});
