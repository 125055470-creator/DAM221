import React from 'react';
import { SafeAreaView, ScrollView, View, Text, TextInput, Pressable, StyleSheet, Switch } from 'react-native';
import BarraInferior from '../components/BarraInferior';

export default function AdminAdministradoresScreen() {
  return (
    <SafeAreaView style={estilos.contenedor}>
      <View style={estilos.barraArriba}>
        <Text style={estilos.nombreApp}>Banco de Tiempo</Text>
        <Text style={estilos.admin}>ADMIN</Text>
      </View>

      <ScrollView contentContainerStyle={estilos.contenido}>
        <Text style={estilos.titulo}>Administradores</Text>

        <View style={estilos.resumen}>
          <View style={estilos.cajaResumen}>
            <Text style={estilos.numero}>4</Text>
            <Text style={estilos.textoChico}>Total</Text>
          </View>
          <View style={estilos.cajaResumen}>
            <Text style={estilos.numero}>3</Text>
            <Text style={estilos.textoChico}>Activos</Text>
          </View>
          <View style={estilos.cajaResumen}>
            <Text style={estilos.numero}>1</Text>
            <Text style={estilos.textoChico}>Suspendidos</Text>
          </View>
        </View>

        <View style={estilos.tarjeta}>
          <Text style={estilos.subtitulo}>Nuevo administrador</Text>

          <Text style={estilos.label}>Nombre completo</Text>
          <TextInput style={estilos.input} placeholder="Escribe el nombre completo" />

          <Text style={estilos.label}>Correo</Text>
          <TextInput style={estilos.input} placeholder="Escribe el correo" keyboardType="email-address" autoCapitalize="none" />

          <Text style={estilos.label}>Contraseña temporal</Text>
          <TextInput style={estilos.input} placeholder="Escribe una contraseña" secureTextEntry />

          <Pressable style={estilos.botonGuardar}>
            <Text style={estilos.textoGuardar}>Guardar administrador</Text>
          </Pressable>
        </View>

        <Text style={estilos.subtitulo}>Lista de administradores</Text>
        <TextInput style={estilos.buscador} placeholder="Buscar por nombre o correo" />

        <View style={estilos.tarjeta}>
          <View style={estilos.fila}>
            <View>
              <Text style={estilos.nombre}>Alexa Arellano</Text>
              <Text style={estilos.textoChico}>alexa@correo.com</Text>
            </View>
            <Text style={estilos.etiquetaSuper}>Super admin</Text>
          </View>
          <View style={estilos.fila}>
            <View style={estilos.fila}>
              <Text style={estilos.textoChico}>Activo </Text>
            </View>
          </View>
        </View>

        <View style={estilos.tarjeta}>
          <View style={estilos.fila}>
            <View>
              <Text style={estilos.nombre}>Danilo Hernández</Text>
              <Text style={estilos.textoChico}>danilo@correo.com</Text>
            </View>
            <Text style={estilos.etiquetaAdmin}>Administrador</Text>
          </View>
          <View style={estilos.fila}>
            <View style={estilos.fila}>
              <Text style={estilos.textoChico}>Activo </Text>
            </View>
            <View style={estilos.fila}>
              <Pressable style={estilos.botonEliminar}>
                <Text style={estilos.textoEliminar}>Desactivar Cuenta</Text>
              </Pressable>
            </View>
          </View>
        </View>

        <View style={estilos.tarjeta}>
          <View style={estilos.fila}>
            <View>
              <Text style={estilos.nombre}>Emilio Rivera</Text>
              <Text style={estilos.textoChico}>emilio@correo.com</Text>
            </View>
            <Text style={estilos.etiquetaAdmin}>Administrador</Text>
          </View>
          <View style={estilos.fila}>
            <View style={estilos.fila}>
              <Text style={estilos.textoChico}>Activo </Text>
            </View>
            <View style={estilos.fila}>
              <Pressable style={estilos.botonEliminar}>
                <Text style={estilos.textoEliminar}>Desactivar Cuenta</Text>
              </Pressable>
            </View>
          </View>
        </View>

        <View style={estilos.tarjeta}>
          <View style={estilos.fila}>
            <View>
              <Text style={estilos.nombre}>Luis Herrera</Text>
              <Text style={estilos.textoChico}>luis@correo.com</Text>
            </View>
            <Text style={estilos.etiquetaSuspendido}>Suspendido</Text>
          </View>
          <View style={estilos.fila}>
            <View style={estilos.fila}>
              <Text style={estilos.textoChico}>Suspendido </Text>
            </View>
            <View style={estilos.fila}>
              <Pressable style={estilos.botonEliminar}>
                <Text style={estilos.textoEliminar}>Desactivar Cuenta</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>

      <BarraInferior tipo="admin" />
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  contenedor: { flex: 1, backgroundColor: '#F4F8F7', paddingTop: 30 },
  barraArriba: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16 },
  nombreApp: { fontSize: 24, fontWeight: 'bold', color: '#006B49', paddingBottom: 20 },
  admin: { backgroundColor: '#E8EBFA', color: '#3F4C8F', fontWeight: 'bold', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20, overflow: 'hidden' },
  contenido: { padding: 16 },
  etiqueta: { fontSize: 11, fontWeight: 'bold', color: '#3F4C8F' },
  titulo: { fontSize: 26, fontWeight: 'bold', color: '#0F172A', marginTop: 4 },
  texto: { fontSize: 14, color: '#334155', marginTop: 4, marginBottom: 14 },
  resumen: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 14 },
  cajaResumen: { flex: 1, backgroundColor: 'white', borderRadius: 14, padding: 12, alignItems: 'center', marginHorizontal: 4, borderWidth: 1, borderColor: '#E2E8F0' },
  numero: { fontSize: 22, fontWeight: 'bold', color: '#3F4C8F' },
  tarjeta: { backgroundColor: 'white', borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#E2E8F0' },
  subtitulo: { fontSize: 16, fontWeight: 'bold', color: '#0F172A', marginBottom: 10 },
  label: { fontSize: 12, fontWeight: 'bold', color: '#334155', marginTop: 8, marginBottom: 4 },
  input: { backgroundColor: '#F4F8F7', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, padding: 12 },
  buscador: { backgroundColor: 'white', borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, padding: 12, marginBottom: 14 },
  fila: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rol: { flex: 1, borderWidth: 1, borderColor: '#E2E8F0', borderRadius: 12, padding: 10, alignItems: 'center', marginRight: 8 },
  rolActivo: { flex: 1, backgroundColor: '#3F4C8F', borderRadius: 12, padding: 10, alignItems: 'center', marginRight: 8 },
  textoRol: { fontSize: 13, color: '#334155' },
  textoRolActivo: { fontSize: 13, color: 'white', fontWeight: 'bold' },
  botonGuardar: { backgroundColor: '#3F4C8F', borderRadius: 14, padding: 14, alignItems: 'center', marginTop: 16 },
  textoGuardar: { color: 'white', fontWeight: 'bold', fontSize: 15 },
  nombre: { fontSize: 16, fontWeight: 'bold', color: '#0F172A' },
  textoChico: { fontSize: 12, color: '#64748B', marginBottom: 8 },
  etiquetaSuper: { backgroundColor: '#E8EBFA', color: '#3F4C8F', fontSize: 11, fontWeight: 'bold', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, overflow: 'hidden' },
  etiquetaAdmin: { backgroundColor: '#E6F4EE', color: '#006B49', fontSize: 11, fontWeight: 'bold', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, overflow: 'hidden' },
  etiquetaSuspendido: { backgroundColor: '#FDECEA', color: '#B3261E', fontSize: 11, fontWeight: 'bold', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, overflow: 'hidden' },
  botonEditar: { borderWidth: 1, borderColor: '#3F4C8F', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7, marginRight: 8 },
  textoEditar: { color: '#3F4C8F', fontWeight: 'bold', fontSize: 12 },
  botonEliminar: { backgroundColor: '#FDECEA', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 7},
  textoEliminar: { color: '#B3261E', fontWeight: 'bold', fontSize: 12 },
});