
import React, { useState, useEffect } from 'react';
import { View, Text, Pressable, StyleSheet, TextInput, ScrollView } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { agregarFavorito } from '../services/favoritosService';
import { registrarSolicitud, obtenerDetalleServicio } from '../services/solicitudesService';

export default function SolicitudIntercambioScreen() {

  const { id, nombre, servicioId } = useLocalSearchParams();
  console.log('ID del miembro:', id);
  console.log('Nombre del miembro:', nombre);
  console.log('ID del servicio:', servicioId);

  const [servicio, setServicio] = useState(null);
  const [fecha, setFecha] = useState('');
  const [mensaje, setMensaje] = useState('');

  useEffect(() => {
    cargarServicio();
  }, [servicioId]);

  async function cargarServicio() {
    try {
      const datos = await obtenerDetalleServicio(servicioId);
      setServicio(datos);
    } catch (error) {
      setMensaje(error.message);
    }
  }

  function regresar() {
    router.replace({
      pathname: '/servicios',
      params: { id, nombre }
    });
  }

  async function guardarFavorito() {
    try {
      await agregarFavorito(id, servicioId);
      setMensaje('Servicio guardado en favoritos');
    } catch (error) {
      setMensaje(error.message);
    }
  }

  async function enviarSolicitud() {
    try {
      await registrarSolicitud(id, servicioId, fecha);

      router.replace({
        pathname: '/solicitudes',
        params: { id, nombre }
      });

    } catch (error) {
      setMensaje(error.message);
    }
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollView>
        <View style={estilos.ventana}>

          <View style={estilos.filaArriba}>
            <View style={{ flex: 1 }}>
              <Text style={estilos.titulo}>
                Enviar Solicitud de Intercambio
              </Text>
            </View>

            <Pressable style={estilos.botonCerrar} onPress={regresar}>
              <Text>x</Text>
            </Pressable>
          </View>

          {servicio !== null && (
            <View>

              <View style={estilos.resumen}>
                <View style={{ flex: 1 }}>
                  <Text style={estilos.servicio}>
                    {servicio.titulo}
                  </Text>

                  <Text style={estilos.textoChico}>
                    Con {servicio.usuario}
                  </Text>
                </View>

                <View style={{ alignItems: 'flex-end' }}>
                  <Text style={estilos.textoChico}>Costo total</Text>

                  <Text style={estilos.costo}>
                    {servicio.duracion} crédito(s) ({servicio.duracion}h)
                  </Text>
                </View>
              </View>

              <Text style={estilos.descripcion}>
                {servicio.descripcion}
              </Text>

              <Pressable style={estilos.botonFavorito} onPress={guardarFavorito}>
                <Text style={estilos.textoFavorito}>
                  ♡ Agregar a favoritos
                </Text>
              </Pressable>

              <View style={estilos.saldoSuficiente}>
                <View>
                  <Text style={estilos.saldoTitulo}>
                    Créditos necesarios: {servicio.duracion}
                  </Text>

                  <Text style={estilos.saldoTexto}>
                    El costo depende de la duración del servicio.
                  </Text>
                </View>
              </View>

              <Text style={estilos.label}>Fecha y hora propuesta</Text>

              <TextInput
                style={estilos.fecha}
                placeholder="Ej. Sábado 12 de diciembre, 10:30 AM"
                value={fecha}
                onChangeText={setFecha}
              />

              <Pressable style={estilos.botonEnviar} onPress={enviarSolicitud}>
                <Text style={estilos.textoBoton}>
                  Confirmar y Enviar Solicitud
                </Text>
              </Pressable>

              <Text style={estilos.aviso}>
                El crédito se descontará únicamente al finalizar la sesión con conformidad.
              </Text>

            </View>
          )}

          {mensaje !== '' && (
            <Text style={estilos.mensaje}>{mensaje}</Text>
          )}

        </View>
      </ScrollView>
    </View>
  );
}

const estilos = StyleSheet.create({
  ventana: {
    backgroundColor: 'white',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 20,
    paddingBottom: 30,
    paddingTop: 200,
  },
  filaArriba: { flexDirection: 'row', marginBottom: 14 },
  titulo: { fontSize: 22, fontWeight: 'bold', color: '#0F172A' },
  botonCerrar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F1F5F4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resumen: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F8F7',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  servicio: { fontSize: 16, fontWeight: 'bold', color: '#0F172A' },
  textoChico: { fontSize: 12, color: '#64748B' },
  costo: { fontSize: 17, fontWeight: 'bold', color: '#9A4A00' },
  descripcion: {
    fontSize: 14,
    color: '#334155',
    marginVertical: 14,
  },
  botonFavorito: {
    borderWidth: 1,
    borderColor: '#006B49',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
  },
  textoFavorito: {
    color: '#006B49',
    fontWeight: 'bold',
  },
  saldoSuficiente: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F4EE',
    borderRadius: 14,
    padding: 12,
    marginVertical: 14,
  },
  saldoTitulo: { fontWeight: 'bold', color: '#006B49' },
  saldoTexto: { fontSize: 12, color: '#006B49' },
  label: { fontSize: 14, fontWeight: 'bold', color: '#0F172A', marginBottom: 6 },
  fecha: {
    backgroundColor: '#F5F4EF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 50,
    marginBottom: 6,
  },
  botonEnviar: {
    backgroundColor: '#0F7B75',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 14,
  },
  textoBoton: { color: 'white', fontWeight: 'bold', fontSize: 15 },
  aviso: { textAlign: 'center', fontSize: 12, color: '#64748B', marginTop: 12 },
  mensaje: {
    color: '#334155',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 14,
  },
});
