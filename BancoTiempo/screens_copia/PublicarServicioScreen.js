
import React, { useState } from 'react';
import { SafeAreaView, ScrollView, View, Text, TextInput, Switch, Pressable, StyleSheet, Alert } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { registrarServicio } from '../services/serviciosService';

export default function PublicarServicioScreen() {

  const { id, nombre } = useLocalSearchParams();

  const [duracion, setDuracion] = useState(0);
  const [disponibilidad, setDisponibilidad] = useState('');

  const [titulo, setTitulo] = useState('');
  const [categoria, setCategoria] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [activo, setActivo] = useState(true);

  async function guardar() {
    try {
      await registrarServicio(
        id,
        titulo,
        categoria,
        descripcion,
        duracion,
        disponibilidad,
        activo
      );

      Alert.alert(
        'Servicio publicado',
        'Tu servicio se guardó correctamente',
        [
          {
            text: 'Aceptar',
            onPress: () => router.replace({
              pathname: '/servicios',
              params: { id, nombre }
            })
          }
        ]
      );

    } catch (error) {
      Alert.alert('Error', error.message);
    }
  }

  return (
    <SafeAreaView style={estilos.contenedor}>
      <ScrollView contentContainerStyle={estilos.scroll}>

        <Text style={estilos.tituloPantalla}>Publicar o Editar Servicio</Text>

        <Pressable
          style={estilos.botonCerrar}
          onPress={() => router.replace({
            pathname: '/servicios',
            params: { id, nombre }
          })}
        >
          <Text>x</Text>
        </Pressable>

        <View style={estilos.tarjeta}>
          <View style={estilos.fila}>
            <View style={{ flex: 1 }}>
              <Text style={estilos.subtitulo}>Servicio Activo / Visible</Text>
            </View>
            <Switch
              value={activo}
              onValueChange={setActivo}
              trackColor={{ true: '#006B49' }}
            />
          </View>

          <Text style={estilos.texto}>
            Los vecinos de tu comunidad pueden encontrar este intercambio en el catálogo.
          </Text>
        </View>

        <View style={estilos.tarjeta}>
          <Text style={estilos.subtitulo}>Título del servicio *</Text>
          <Text style={estilos.ayuda}>
            Describe brevemente qué talento o ayuda vas a compartir con tu vecindario.
          </Text>

          <TextInput
            style={estilos.input}
            placeholder="Escribe aqui"
            value={titulo}
            onChangeText={setTitulo}
          />
        </View>

        <View style={estilos.tarjeta}>
          <Text style={estilos.subtitulo}>Categoría *</Text>
          <Text style={estilos.ayuda}>
            Facilita que las personas encuentren tu oferta en el banco de tiempo.
          </Text>

          <TextInput
            style={estilos.input}
            placeholder="Escribe la categoría"
            value={categoria}
            onChangeText={setCategoria}
          />
        </View>

        <View style={estilos.tarjeta}>
          <Text style={estilos.subtitulo}>Descripción detallada *</Text>
          <Text style={estilos.ayuda}>
            Explica qué incluye la actividad y qué ingredientes o materiales debe aportar el solicitante.
          </Text>

          <TextInput
            style={estilos.inputGrande}
            placeholder="Escribe aqui"
            multiline={true}
            value={descripcion}
            onChangeText={setDescripcion}
            maxLength={600}
          />

          <View style={estilos.filaEntre}>
            <Text style={estilos.textoChico}>Mínimo 50 caracteres</Text>
            <Text style={estilos.textoChico}>
              {descripcion.length} / 600
            </Text>
          </View>
        </View>

        <View style={estilos.tarjeta}>
          <Text style={estilos.subtitulo}>Duración estimada *</Text>
          <Text style={estilos.ayuda}>1 hora = 1 crédito</Text>

          <View style={estilos.fila}>
            <Pressable
              style={[estilos.duracion, duracion === 1 && estilos.seleccionado]}
              onPress={() => setDuracion(1)}
            >
              <Text style={estilos.duracionTitulo}>1 hora</Text>
              <Text style={estilos.textoChico}>1 crédito</Text>
            </Pressable>

            <Pressable
              style={[estilos.duracion, duracion === 2 && estilos.seleccionado]}
              onPress={() => setDuracion(2)}
            >
              <Text style={estilos.duracionTitulo}>2 horas</Text>
              <Text style={estilos.textoChico}>2 créditos</Text>
            </Pressable>

            <Pressable
              style={[estilos.duracion, duracion === 3 && estilos.seleccionado]}
              onPress={() => setDuracion(3)}
            >
              <Text style={estilos.duracionTitulo}>3 horas</Text>
              <Text style={estilos.textoChico}>3 créditos</Text>
            </Pressable>
          </View>
        </View>

        <View style={estilos.tarjeta}>
          <Text style={estilos.subtitulo}>Disponibilidad horaria sugerida *</Text>
          <Text style={estilos.ayuda}>
            Indica los momentos habituales en los que puedes prestar el servicio.
          </Text>

          <Pressable
            style={[
              estilos.opcion,
              disponibilidad === 'Fines de semana' && estilos.seleccionado
            ]}
            onPress={() => setDisponibilidad('Fines de semana')}
          >
            <Text style={estilos.opcionTitulo}>Fines de semana</Text>
          </Pressable>

          <Pressable
            style={[
              estilos.opcion,
              disponibilidad === 'Entre semana' && estilos.seleccionado
            ]}
            onPress={() => setDisponibilidad('Entre semana')}
          >
            <Text style={estilos.opcionTitulo}>Entre semana</Text>
          </Pressable>

          <Pressable
            style={[
              estilos.opcion,
              disponibilidad === 'Horario flexible a convenir' && estilos.seleccionado
            ]}
            onPress={() => setDisponibilidad('Horario flexible a convenir')}
          >
            <View style={{ flex: 1 }}>
              <Text style={estilos.opcionTitulo}>Horario flexible a convenir</Text>
              <Text style={estilos.textoChico}>
                Coordinación mediante chat interno
              </Text>
            </View>
          </Pressable>
        </View>

        <Pressable
          style={estilos.botonGuardar}
          onPress={guardar}
        >
          <Text style={estilos.textoBotonGuardar}>
            Guardar y Publicar Servicio
          </Text>
        </Pressable>

      </ScrollView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#F4F8F7',
    paddingTop: 30
  },
  scroll: {
    padding: 16
  },
  tituloPantalla: {
    textAlign: 'center',
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 14
  },
  tarjeta: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0'
  },
  fila: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  filaEntre: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  subtitulo: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0F172A'
  },
  texto: {
    fontSize: 13,
    color: '#334155'
  },
  ayuda: {
    fontSize: 13,
    color: '#334155',
    marginVertical: 6
  },
  textoChico: {
    fontSize: 12,
    color: '#64748B'
  },
  input: {
    backgroundColor: '#F5F4EF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 50
  },
  inputGrande: {
    backgroundColor: '#F5F4EF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 12,
    height: 110,
    textAlignVertical: 'top',
    marginBottom: 8
  },
  duracion: {
    flex: 1,
    backgroundColor: '#F5F4EF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
    marginRight: 8
  },
  duracionTitulo: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#0F172A'
  },
  opcion: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F4EF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 12,
    marginTop: 8
  },
  opcionTitulo: {
    fontWeight: 'bold',
    color: '#0F172A'
  },
  botonGuardar: {
    backgroundColor: '#006B49',
    padding: 15,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 10
  },
  textoBotonGuardar: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 15
  },
  botonCerrar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#a9ccc3',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    position: 'absolute',
    top: 10,
    right: 10
  },
  seleccionado: {
    borderColor: '#006B49',
    borderWidth: 2,
    backgroundColor: '#E6F4EE'
  }
});
