
import React, { useState, useCallback } from 'react';
import { SafeAreaView, ScrollView, View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import { router, useLocalSearchParams, useFocusEffect } from 'expo-router';
import { obtenerCatalogoServicios } from '../services/serviciosService';

export default function ServiciosScreen() {

  const { id, nombre } = useLocalSearchParams();

  const [servicios, setServicios] = useState([]);

  useFocusEffect(
    useCallback(() => {
      cargarServicios();
    }, [])
  );

  async function cargarServicios() {
    try {
      const datos = await obtenerCatalogoServicios();
      setServicios(datos);
    } catch (error) {
      console.log('Error al cargar servicios:', error);
    }
  }

  return (
    <SafeAreaView style={estilos.contenedor}>
      <ScrollView contentContainerStyle={estilos.contenido}>

        <View style={estilos.saldo}>
          <Text style={estilos.saldoGrande}>
            Tu saldo disponible: 4 Créditos de Tiempo
          </Text>
        </View>

        <View style={estilos.buscador}>
          <TextInput
            editable={false}
            style={estilos.entrada}
            placeholder="Buscar habilidades"
          />
        </View>

        <View style={estilos.botonAgregar}>
          <Pressable
            onPress={() => router.push({
              pathname: '/publicarServicio',
              params: { id, nombre }
            })}
          >
            <Text style={estilos.agregar}>+ Agregar Servicio</Text>
          </Pressable>
        </View>

        <Text style={estilos.titulo}>Servicios</Text>

        {servicios.length === 0 ? (

          <View style={estilos.tarjeta}>
            <Text style={estilos.texto}>
              Todavía no hay servicios publicados.
            </Text>
          </View>

        ) : (

          servicios.map((servicio) => (
            <View style={estilos.tarjeta} key={servicio.id}>

              <View style={estilos.fila}>
                <View style={estilos.usuarioDetalle}>
                  <Text style={estilos.usuario}>
                    {Number(servicio.usuario_id) === Number(id)
                      ? nombre
                      : 'Usuario'}
                  </Text>
                  <Text style={estilos.textoChico}>
                    Servicio disponible
                  </Text>
                </View>
              </View>

              <Text style={estilos.tituloServicio}>
                {servicio.titulo}
              </Text>

              <Text style={estilos.textoChico}>
                {servicio.categoria}
              </Text>

              <Text style={estilos.texto}>
                {servicio.descripcion}
              </Text>

              <View style={estilos.filaDatos}>
                <Text style={estilos.duracion}>
                  {servicio.duracion} h ({servicio.duracion} crédito{Number(servicio.duracion) > 1 ? 's' : ''})
                </Text>

                <Text style={estilos.textoChico}>
                  {servicio.disponibilidad}
                </Text>
              </View>

              <View style={estilos.pie}>
                <View style={estilos.botonDetalle}>                  
                <Pressable
                  onPress={() => router.push({
                    pathname: '/solicitudIntercambio',
                    params: {
                      id,
                      nombre,
                      servicioId: servicio.id
                    }
                  })}
                >
                  <Text style={estilos.textoBoton}>
                    Ver detalles
                  </Text>
                </Pressable>
                </View>
              </View>

            </View>
          ))

        )}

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
  saldo: {
    backgroundColor: '#0F7B75',
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
  },
  saldoGrande: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  buscador: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 50,
    justifyContent: 'center',
    marginBottom: 14,
  },
  entrada: {
    flex: 1,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 10,
    paddingTop: 10,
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
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
  },
  usuarioDetalle: {
    marginLeft: 12,
  },
  usuario: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  textoChico: {
    fontSize: 12,
    color: '#64748B',
  },
  tituloServicio: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 12,
  },
  texto: {
    fontSize: 14,
    color: '#334155',
    marginTop: 4,
  },
  filaDatos: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  duracion: {
    backgroundColor: '#E6F4EE',
    color: '#006B49',
    fontWeight: 'bold',
    fontSize: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginRight: 8,
  },
  pie: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  botonDetalle: {
    backgroundColor: '#006B49',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 14,
  },
  textoBoton: {
    color: 'white',
    fontWeight: 'bold',
  },
  botonAgregar: {
    backgroundColor: '#799f99',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 14,
  },
  agregar: {
    textAlign: 'center',
    fontSize: 15,
    fontWeight: 'bold',
  }
});
