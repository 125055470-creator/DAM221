
import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, KeyboardAvoidingView, StyleSheet, ScrollView } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { registrarHabilidad } from '../services/habilidadesService';

export default function EditarHabilidadScreen() {

  const { id, nombre } = useLocalSearchParams();

  const [titulo, setTitulo] = useState('');
  const [categoria, setCategoria] = useState('');
  const [nivel, setNivel] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [mensaje, setMensaje] = useState('');

  function regresar() {
    router.replace({
      pathname: '/menuM',
      params: { id, nombre }
    });
  }

  async function guardar() {
    try {
      await registrarHabilidad(id, titulo, categoria, nivel, descripcion, true);
      regresar();
    } catch (error) {
      setMensaje(error.message);
    }
  }

  return (
    <View style={{ flex: 1 }}>
      <KeyboardAvoidingView behavior={'padding'} style={{ flex: 1 }}>
        <ScrollView>
          <View style={estilos.ventana}>

            <View style={estilos.filaArriba}>
              <View style={{ flex: 1 }}>
                <Text style={estilos.titulo}>Agregar Habilidad</Text>
                <Text style={estilos.texto}>
                  Agrega los detalles que verán los demás.
                </Text>
              </View>

              <Pressable style={estilos.botonCerrar} onPress={regresar}>
                <Text>x</Text>
              </Pressable>
            </View>

            <Text style={estilos.label}>Título de la Habilidad</Text>

            <TextInput
              style={estilos.input}
              placeholder="Escribe el título"
              value={titulo}
              onChangeText={setTitulo}
            />

            <Text style={estilos.label}>Categoría</Text>

            <TextInput
              style={estilos.input}
              placeholder="Escribe la categoría"
              value={categoria}
              onChangeText={setCategoria}
            />

            <Text style={estilos.label}>Nivel de Dominio</Text>

            <View style={estilos.fila}>

              <Pressable
                style={[estilos.nivel, nivel === 'Básico' && estilos.nivelActivo]}
                onPress={() => setNivel('Básico')}
              >
                <Text style={estilos.nivelTitulo}>Básico</Text>
              </Pressable>

              <Pressable
                style={[estilos.nivel, nivel === 'Intermedio' && estilos.nivelActivo]}
                onPress={() => setNivel('Intermedio')}
              >
                <Text style={estilos.nivelTitulo}>Intermedio</Text>
              </Pressable>

              <Pressable
                style={[estilos.nivel, nivel === 'Avanzado' && estilos.nivelActivo]}
                onPress={() => setNivel('Avanzado')}
              >
                <Text style={estilos.nivelTitulo}>Avanzado</Text>
              </Pressable>

            </View>

            <Text style={estilos.label}>Descripción</Text>

            <TextInput
              style={estilos.descripcion}
              placeholder="Describe tu habilidad"
              value={descripcion}
              onChangeText={setDescripcion}
              multiline
            />

            {mensaje !== '' && (
              <Text style={estilos.error}>{mensaje}</Text>
            )}

            <View style={estilos.filaBotones}>

              <Pressable style={estilos.botonCancelar} onPress={regresar}>
                <Text style={estilos.textoCancelar}>Cancelar</Text>
              </Pressable>

              <Pressable style={estilos.botonGuardar} onPress={guardar}>
                <Text style={estilos.textoGuardar}>Guardar Cambios</Text>
              </Pressable>

            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const estilos = StyleSheet.create({
  ventana: {
    backgroundColor: 'white',
    borderRadius: 28,
    padding: 20,
    paddingTop: 200,
  },
  filaArriba: { flexDirection: 'row', marginBottom: 14 },
  titulo: { fontSize: 24, fontWeight: 'bold', color: '#0F172A' },
  texto: { color: '#334155', fontSize: 14 },
  botonCerrar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F1F5F4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#F5F4EF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 50,
    marginBottom: 14,
  },
  descripcion: {
    backgroundColor: '#F5F4EF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 12,
    height: 100,
    marginBottom: 14,
    textAlignVertical: 'top',
  },
  fila: { flexDirection: 'row', marginBottom: 18 },
  nivel: {
    flex: 1,
    backgroundColor: '#F5F4EF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
    marginRight: 8,
  },
  nivelActivo: {
    backgroundColor: '#9CF3E6',
    borderColor: '#006B49',
  },
  nivelTitulo: { fontWeight: 'bold', color: '#0F172A' },
  filaBotones: { flexDirection: 'row' },
  botonCancelar: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    marginRight: 10,
  },
  textoCancelar: { color: '#0F172A', fontWeight: 'bold' },
  botonGuardar: {
    flex: 1,
    backgroundColor: '#0F7B75',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
  },
  textoGuardar: { color: 'white', fontWeight: 'bold' },
  error: {
    color: '#C62828',
    marginBottom: 12,
  },
});
