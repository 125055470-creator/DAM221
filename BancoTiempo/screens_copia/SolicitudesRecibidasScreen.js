
import React, { useState, useCallback } from 'react';
import { SafeAreaView, View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { obtenerRecibidas, obtenerEnviadas, cambiarEstado, finalizarIntercambio } from '../services/solicitudesService';

export default function SolicitudesRecibidasScreen({ id, nombre }) {

  const [recibidas, setRecibidas] = useState([]);
  const [enviadas, setEnviadas] = useState([]);
  const [mensaje, setMensaje] = useState('');

  useFocusEffect(
    useCallback(() => {
      cargarSolicitudes();
    }, [id])
  );

  async function cargarSolicitudes() {
    try {
      const datosRecibidas = await obtenerRecibidas(id);
      const datosEnviadas = await obtenerEnviadas(id);

      setRecibidas(datosRecibidas);
      setEnviadas(datosEnviadas);
      setMensaje('');

    } catch (error) {
      setMensaje(error.message);
    }
  }

  async function modificarSolicitud(solicitudId, estado) {
    try {
      await cambiarEstado(solicitudId, id, estado);
      await cargarSolicitudes();
    } catch (error) {
      setMensaje(error.message);
    }
  }


async function completarIntercambio(solicitudId) {
  try {
    await finalizarIntercambio(solicitudId, id);
    await cargarSolicitudes();
    setMensaje('Intercambio completado correctamente');
  } catch (error) {
    setMensaje(error.message);
  }
}


  return (
    <SafeAreaView style={estilos.contenedor}>
      <ScrollView>

        <View style={estilos.seccion}>

          <View style={estilos.filaEntre}>
            <Text style={estilos.titulo}>Solicitudes Recibidas</Text>

            <Text style={estilos.pendientes}>
              {recibidas.filter(s => s.estado === 'pendiente').length} pendientes
            </Text>
          </View>

          {mensaje !== '' && (
            <Text style={estilos.error}>{mensaje}</Text>
          )}

          {recibidas.length === 0 && (
            <Text style={estilos.texto}>
              No tienes solicitudes recibidas.
            </Text>
          )}

          {recibidas.map(solicitud => (
            <View
              key={solicitud.id}
              style={solicitud.estado === 'aceptada'
                ? estilos.tarjetaAceptada
                : estilos.tarjeta}
            >

              <View style={estilos.fila}>
                <Text style={estilos.nombre}>
                  {solicitud.usuario}
                </Text>

                <Text style={estilos.etiquetaEstado}>
                  {solicitud.estado}
                </Text>
              </View>

              <View style={estilos.cajaServicio}>

                <Text style={estilos.etiquetaVerde}>
                  SERVICIO SOLICITADO
                </Text>

                <Text style={estilos.servicio}>
                  {solicitud.servicio}
                </Text>

                <Text style={estilos.texto}>
                  Propuesta: {solicitud.fecha}
                </Text>

                <Text style={estilos.texto}>
                  Duración: {solicitud.duracion} hora(s)
                </Text>

              </View>

              {solicitud.estado === 'pendiente' && (
                <View style={estilos.filaBotones}>

                  <Pressable
                    style={estilos.botonRechazar}
                    onPress={() => modificarSolicitud(solicitud.id, 'rechazada')}
                  >
                    <Text style={estilos.textoRechazar}>
                      Rechazar
                    </Text>
                  </Pressable>

                  <Pressable
                    style={estilos.botonAceptar}
                    onPress={() => modificarSolicitud(solicitud.id, 'aceptada')}
                  >
                    <Text style={estilos.textoAceptar}>
                      Aceptar
                    </Text>
                  </Pressable>

                </View>
              )}

              {solicitud.estado === 'aceptada' && (
                <Text style={estilos.textoVerde}>
                  Intercambio confirmado
                </Text>
              )}

            </View>
          ))}

        </View>

        <View style={estilos.seccion}>

          <View style={estilos.filaEntre}>
            <Text style={estilos.titulo}>
              Solicitudes Enviadas
            </Text>
          </View>

          {enviadas.length === 0 && (
            <Text style={estilos.texto}>
              No tienes solicitudes enviadas.
            </Text>
          )}

          {enviadas.map(solicitud => (
            <View
              key={solicitud.id}
              style={solicitud.estado === 'aceptada'
                ? estilos.tarjetaAceptada
                : estilos.tarjeta}
            >

              <View style={estilos.fila}>

                <Text style={estilos.nombre}>
                  {solicitud.usuario}
                </Text>

                <Text style={estilos.etiquetaEstado}>
                  {solicitud.estado}
                </Text>

              </View>

              <View style={estilos.cajaServicio}>

                <Text style={estilos.etiquetaVerde}>
                  {solicitud.estado === 'pendiente'
                    ? 'EN ESPERA DE CONFIRMACIÓN'
                    : 'SERVICIO SOLICITADO'}
                </Text>

                <Text style={estilos.servicio}>
                  {solicitud.servicio}
                </Text>

                <Text style={estilos.texto}>
                  Propuesta: {solicitud.fecha}
                </Text>

                <Text style={estilos.texto}>
                  Duración: {solicitud.duracion} hora(s)
                </Text>

              </View>

              {solicitud.estado === 'pendiente' && (
                <View style={estilos.filaBotones}>

                  <Pressable
                    style={estilos.botonRechazar}
                    onPress={() => modificarSolicitud(solicitud.id, 'cancelada')}
                  >
                    <Text style={estilos.textoRechazar}>
                      Cancelar
                    </Text>
                  </Pressable>

                </View>
              )}

              
              {solicitud.estado === 'aceptada' && (
                <View>
                  <Text style={estilos.textoVerde}>
                    Intercambio confirmado
                  </Text>

                  <View style={estilos.filaBotones}>
                    <Pressable
                      style={estilos.botonAceptar}
                      onPress={() => completarIntercambio(solicitud.id)}
                    >
                      <Text style={estilos.textoAceptar}>
                        Finalizar intercambio
                      </Text>
                    </Pressable>
                  </View>
                </View>
              )}

              {solicitud.estado === 'completada' && (
                <Text style={estilos.textoVerde}>
                  Intercambio completado
                </Text>
              )}


            </View>
          ))}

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
  seccion: {
    padding: 16,
    paddingTop: 30,
  },
  filaEntre: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 15,
  },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  pendientes: {
    backgroundColor: '#FFEDE3',
    color: '#9A4A00',
    fontWeight: 'bold',
    fontSize: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  texto: {
    fontSize: 14,
    color: '#334155',
    marginTop: 4,
  },
  tarjeta: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  tarjetaAceptada: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    borderWidth: 3,
    borderColor: '#006B49',
  },
  nombre: {
    flex: 1,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  etiquetaEstado: {
    backgroundColor: '#E6F4EE',
    color: '#006B49',
    fontWeight: 'bold',
    fontSize: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    textTransform: 'capitalize',
  },
  cajaServicio: {
    backgroundColor: '#F4F8F7',
    borderRadius: 14,
    padding: 14,
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  etiquetaVerde: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#006B49',
  },
  servicio: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
    marginVertical: 6,
  },
  filaBotones: {
    flexDirection: 'row',
    marginTop: 12,
  },
  botonRechazar: {
    flex: 1,
    backgroundColor: '#F4F8F7',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    marginRight: 10,
  },
  textoRechazar: {
    color: '#C62828',
    fontWeight: 'bold',
  },
  botonAceptar: {
    flex: 1.3,
    backgroundColor: '#0F7B75',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
  },
  textoAceptar: {
    color: 'white',
    fontWeight: 'bold',
  },
  textoVerde: {
    color: '#006B49',
    fontWeight: 'bold',
    marginTop: 12,
  },
  error: {
    color: '#C62828',
    marginBottom: 12,
  },
});
