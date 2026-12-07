import React from 'react';
import {SafeAreaView, ScrollView, View, Text, TextInput, StyleSheet, Switch} from 'react-native';
import { router } from 'expo-router';

export default function AdminCategoriaScreen() {
  return (
    <SafeAreaView style={estilos.contenedor}>
      <View style={estilos.barraArriba}>
        <Text style={estilos.nombreApp}>Banco de Tiempo</Text>
        <Text style={estilos.admin}>ADMIN</Text>
      </View>

      <ScrollView contentContainerStyle={estilos.contenido}>
        <View style={estilos.tarjeta}>
          <Text style={estilos.tituloTarjeta}>Nueva Categoría</Text>
          <Text style={estilos.textoChico}>Añade categorías al banco</Text>

          <View style={estilos.campo}>
            <TextInput
              editable={false}
              style={estilos.entrada}
              placeholder="Nombre de la categoría"
            />
          </View>

          <View style={[estilos.campo, estilos.campoGrande]}>
            <TextInput
              editable={false}
              style={estilos.entrada}
              placeholder="Descripción"
              multiline
            />
          </View>

          <View style={estilos.pieDerecha}>
            <View style={estilos.botonCrear}>
              <Text style={estilos.textoCrear}>Añadir</Text>
            </View>
          </View>
        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#F4F8F7',
    paddingTop: 30,
  },
  contenido: {
    padding: 16,
  },
  barraArriba: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    padding: 12,
  },
  nombreApp: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3F4C8F',
  },
  admin: {
    backgroundColor: '#E8EBFA',
    color: '#3F4C8F',
    fontWeight: 'bold',
    fontSize: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    overflow: 'hidden',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 8,
    marginBottom: 12,
  },
  tarjeta: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textoFlexible: {
    flex: 1,
  },
  tituloTarjeta: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  texto: {
    fontSize: 13,
    color: '#334155',
    marginTop: 10,
  },
  textoChico: {
    fontSize: 12,
    color: '#64748B',
  },
  campo: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 50,
    marginTop: 12,
    justifyContent: 'center',
  },
  campoGrande: {
    height: 90,
    paddingVertical: 8,
    justifyContent: 'flex-start',
  },
  entrada: {
    flex: 1,
  },
  estadoActivo: {
    alignSelf: 'flex-start',
    backgroundColor: '#E6F4EE',
    color: '#006B49',
    fontSize: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    overflow: 'hidden',
    marginVertical: 3,
  },
  pieDerecha: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  estadoRojo: {
    alignSelf: 'flex-start',
    backgroundColor: '#FDECEC',
    color: '#C62828',
    fontSize: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 20,
    overflow: 'hidden',
    marginVertical: 3,
  },
  pie: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  botonEditar: {
    backgroundColor: '#E8EBFA',
    padding: 10,
    borderRadius: 12,
  },
  textoEditar: {
    color: '#3F4C8F',
    fontWeight: 'bold',
  },
  botonCrear: {
    backgroundColor: '#7C3AED',
    padding: 10,
    borderRadius: 12,
  },
  textoCrear: {
    color: 'white',
    fontWeight: 'bold',
  },
});
