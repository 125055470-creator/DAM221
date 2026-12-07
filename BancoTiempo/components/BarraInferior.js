
import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { router, usePathname, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const botonesMiembro = [
  { nombre: 'Servicios', ruta: '/servicios' },
  { nombre: 'Favoritos', ruta: '/favoritos' },
  { nombre: 'Solicitudes', ruta: '/solicitudes' },
  { nombre: 'Créditos', ruta: '/creditos' },
  { nombre: 'Habilidades', ruta: '/menuM' },
  { nombre: 'Cerrar sesión', ruta: '/' },
];

const botonesAdmin = [
  { nombre: 'Usuarios', ruta: '/menuA' },
  { nombre: 'Categorias', ruta: '/categorias' },
  { nombre: 'Supervisión', ruta: '/supervision' },
  { nombre: 'Reportes', ruta: '/reportes' },
  { nombre: 'Cerrar sesión', ruta: '/' },
];

export default function BarraInferior({ tipo }) {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const { id, nombre } = useLocalSearchParams();

  let botones = botonesMiembro;

  if (tipo === 'admin') {
    botones = botonesAdmin;
  }

  return (
    <View style={[estilos.barra, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      {botones.map((b) => {
        const activo = pathname === b.ruta;

        return (
          <Pressable
            key={b.nombre}
            style={activo ? estilos.botonActivo : estilos.boton}
            onPress={() => {
              if (b.nombre === 'Cerrar sesión') {
                router.replace('/');
              } else {
                router.navigate({
                  pathname: b.ruta,
                  params: tipo === 'miembro' ? { id, nombre } : {}
                });
              }
            }}
          >
            <Text style={activo ? estilos.textoActivo : estilos.texto}>
              {b.nombre}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  barra: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'white',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  boton: { alignItems: 'center', padding: 8, borderRadius: 20 },
  botonActivo: { alignItems: 'center', padding: 8, borderRadius: 20, backgroundColor: '#006B49' },
  texto: { fontSize: 11, color: '#334155' },
  textoActivo: { fontSize: 11, color: 'white', fontWeight: 'bold' },
});
