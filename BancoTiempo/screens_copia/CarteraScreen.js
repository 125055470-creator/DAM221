
import React, { useState, useCallback } from 'react';
import { SafeAreaView, ScrollView, View, Text, StyleSheet } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { obtenerSaldo, obtenerMovimientos } from '../services/creditosService';

export default function CarteraScreen({ id, nombre }) {

  const [saldo, setSaldo] = useState(0);
  const [movimientos, setMovimientos] = useState([]);
  const [mensaje, setMensaje] = useState('');

  useFocusEffect(
    useCallback(() => {
      cargarCartera();
    }, [id])
  );

  async function cargarCartera() {
    try {
      const saldoActual = await obtenerSaldo(id);
      const historial = await obtenerMovimientos(id);

      setSaldo(saldoActual);
      setMovimientos(historial);
      setMensaje('');

    } catch (error) {
      setMensaje(error.message);
    }
  }

  const ganados = movimientos
    .filter(m => m.cantidad > 0)
    .reduce((total, m) => total + m.cantidad, 0);

  const gastados = movimientos
    .filter(m => m.cantidad < 0)
    .reduce((total, m) => total + Math.abs(m.cantidad), 0);

  return (
    <SafeAreaView style={estilos.contenedor}>
      <ScrollView contentContainerStyle={estilos.contenido}>

        <Text style={estilos.titulo}>BILLETERA DE TIEMPO</Text>

        <Text style={estilos.subtitulo}>
          1 hora = 1 crédito
        </Text>

        <View style={estilos.tarjetaSaldo}>

          <Text style={estilos.etiquetaSaldo}>
            SALDO DISPONIBLE
          </Text>

          <Text style={estilos.saldo}>
            {saldo}
          </Text>

          <Text style={estilos.unidad}>
            Horas / Créditos
          </Text>

        </View>

        <Text style={estilos.tituloSeccion}>
          Resumen de actividad
        </Text>

        <View style={estilos.fila}>

          <View style={estilos.tarjetaResumen}>
            <Text style={estilos.texto}>
              Créditos ganados
            </Text>

            <Text style={estilos.ganados}>
              +{ganados}
            </Text>
          </View>

          <View style={estilos.tarjetaResumen}>
            <Text style={estilos.texto}>
              Créditos gastados
            </Text>

            <Text style={estilos.gastados}>
              -{gastados}
            </Text>
          </View>

        </View>

        <View style={estilos.bienvenida}>
          <Text style={estilos.textoVerde}>
            Créditos de bienvenida: +5
          </Text>
        </View>

        <Text style={estilos.tituloSeccion}>
          Historial de movimientos
        </Text>

        {mensaje !== '' && (
          <Text style={estilos.error}>{mensaje}</Text>
        )}

        {movimientos.length === 0 && (
          <View style={estilos.tarjetaMovimiento}>
            <Text style={estilos.texto}>
              Todavía no tienes movimientos.
            </Text>
          </View>
        )}

        {movimientos.map(movimiento => (
          <View key={movimiento.id} style={estilos.tarjetaMovimiento}>

            <View style={estilos.fila}>

              <View style={{ flex: 1 }}>

                <Text style={estilos.concepto}>
                  {movimiento.concepto}
                </Text>

                <Text style={estilos.fecha}>
                  {movimiento.fecha}
                </Text>

              </View>

              <Text style={movimiento.cantidad > 0
                ? estilos.ganados
                : estilos.gastados}
              >
                {movimiento.cantidad > 0 ? '+' : ''}
                {movimiento.cantidad}
              </Text>

            </View>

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
  },
  contenido: {
    padding: 20,
    paddingTop: 40,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F172A',
    textAlign: 'center',
  },
  subtitulo: {
    color: '#64748B',
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 20,
  },
  tarjetaSaldo: {
    backgroundColor: '#006B49',
    borderRadius: 24,
    padding: 30,
    alignItems: 'center',
  },
  etiquetaSaldo: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 13,
  },
  saldo: {
    color: 'white',
    fontSize: 48,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  unidad: {
    color: 'white',
    fontSize: 16,
  },
  tituloSeccion: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 24,
    marginBottom: 14,
  },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  tarjetaResumen: {
    flex: 1,
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  texto: {
    color: '#64748B',
    fontSize: 14,
  },
  ganados: {
    color: '#006B49',
    fontSize: 24,
    fontWeight: 'bold',
  },
  gastados: {
    color: '#C62828',
    fontSize: 24,
    fontWeight: 'bold',
  },
  bienvenida: {
    backgroundColor: '#E6F4EE',
    padding: 14,
    borderRadius: 14,
    marginTop: 14,
  },
  textoVerde: {
    color: '#006B49',
    fontWeight: 'bold',
  },
  tarjetaMovimiento: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  concepto: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  fecha: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 6,
  },
  error: {
    color: '#C62828',
    marginBottom: 12,
  },
});
