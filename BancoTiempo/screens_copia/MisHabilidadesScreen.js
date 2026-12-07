
import React, { useState, useCallback } from 'react';
import { SafeAreaView, ScrollView, View, Text, StyleSheet, Pressable } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { obtenerHabilidades } from '../services/habilidadesService';

export default function MisHabilidadesScreen({ id, nombre }) {

  const [habilidades, setHabilidades] = useState([]);

  useFocusEffect(
    useCallback(() => {
      cargarHabilidades();
    }, [id])
  );

  async function cargarHabilidades() {
    try {
      const datos = await obtenerHabilidades(id);
      setHabilidades(datos);
    } catch (error) {
      console.log('Error al cargar habilidades:', error);
    }
  }

  return (
    <SafeAreaView style={estilos.contenedor}>

      <View style={estilos.barraArriba}>
        <Text style={estilos.nombreApp}>Banco de Tiempo</Text>
        <Text style={estilos.creditos}>0 Créditos</Text>
      </View>

      <ScrollView contentContainerStyle={estilos.contenido}>

        <View style={estilos.tarjeta}>
          <Text style={estilos.etiquetaVerde}>PERFIL DE {nombre}</Text>
          <Text style={estilos.titulo}>Mis Habilidades y Talentos</Text>

          <View style={estilos.botonCalis}>
            <Pressable onPress={() => router.push({
              pathname: '/calificaciones',
              params: { id, nombre }
            })}>
              <Text style={estilos.textoBoton}>
                Mis Calificaciones ➜
              </Text>
            </Pressable>
          </View>
        </View>

        <View style={estilos.filaEntre}>
          <Text style={estilos.subtitulo}>
            Habilidades activas ({habilidades.filter(h => Number(h.activo) === 1).length})
          </Text>
          <Text style={estilos.textoChico}>1h servicio = 1 crédito</Text>
        </View>

        <Pressable
          style={estilos.botonAgregar}
          onPress={() => router.push({
            pathname: '/editarHabilidad',
            params: { id, nombre }
          })}
        >
          <Text style={estilos.textoBoton}>
            + Agregar nueva habilidad
          </Text>
        </Pressable>

        {habilidades.length === 0 && (
          <Text style={estilos.texto}>
            Todavía no tienes habilidades registradas.
          </Text>
        )}

        {habilidades.map((habilidad) => (
          <View style={estilos.tarjeta} key={habilidad.id}>

            <Text style={estilos.categoria}>
              {habilidad.categoria}
            </Text>

            <Text style={estilos.tituloHabilidad}>
              {habilidad.titulo}
            </Text>

            <Text style={
              Number(habilidad.activo) === 1
                ? estilos.estadoActivo
                : estilos.estadoInactivo
            }>
              {Number(habilidad.activo) === 1 ? 'Activa' : 'Inactiva'}
            </Text>

            <Text style={estilos.detalle}>
              {habilidad.descripcion}
            </Text>

            <Text style={estilos.textoChico}>
              Nivel de dominio: {habilidad.nivel}
            </Text>

            <Text style={estilos.textoChico}>
              {habilidad.intercambiosCompletados} intercambios completados
            </Text>

          </View>
        ))}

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
    color: '#006B49',
  },
  creditos: {
    backgroundColor: '#FFEDE3',
    color: '#9A4A00',
    fontWeight: 'bold',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  tarjeta: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  etiquetaVerde: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#006B49',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0F172A',
    marginVertical: 6,
  },
  subtitulo: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  texto: {
    fontSize: 14,
    color: '#334155',
  },
  textoChico: {
    fontSize: 12,
    color: '#64748B',
  },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filaEntre: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  botonAgregar: {
    backgroundColor: '#0F7B75',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 14,
  },
  textoBoton: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15,
  },
  cajaIcono: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#F1F5F4',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  icono: {
    fontSize: 20,
  },
  detalle: {
    flex: 1,
  },
  categoria: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: 'bold',
  },
  tituloHabilidad: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  estadoActivo: {
    backgroundColor: '#E6F4EE',
    color: '#006B49',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    fontSize: 12,
  },
  estadoInactivo: {
    backgroundColor: '#FFF6D6',
    color: '#8A6A00',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    fontSize: 12,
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
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 8,
    marginRight: 8,
  },
  textoEditar: {
    color: '#006B49',
    fontWeight: 'bold',
  },
  botonEliminar: {
    backgroundColor: '#FDECEC',
    borderRadius: 12,
    padding: 8,
  },
  textoEliminar: {
    color: '#C62828',
    fontWeight: 'bold',
  },
  botonCalis: {
    backgroundColor: '#5b807e',
    borderRadius: 14,
    alignItems: 'center',
    width: 150,
    height: 25,
    justifyContent: 'center',
  },
});
