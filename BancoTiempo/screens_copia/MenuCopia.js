import React, { useState } from 'react';
import { View, Text, Button, ScrollView, StyleSheet } from 'react-native';

import RegistroScreen from './RegistroScreen';
import LoginMiembroScreen from './LoginMiembroScreen';
import LoginAdminScreen from './LoginAdminScreen';
import MisHabilidadesScreen from './MisHabilidadesScreen';
import EditarHabilidadScreen from './EditarHabilidadScreen';
import PublicarServicioScreen from './PublicarServicioScreen';
import ServiciosScreen from './ServiciosScreen';
import FavoritosScreen from './FavoritosScreen';
import SolicitudIntercambioScreen from './SolicitudIntercambioScreen';
import SolicitudesRecibidasScreen from './SolicitudesRecibidasScreen';
import IntercambioScreen from './IntercambioScreen';
import MisCalificacionesScreen from './MisCalificacionesScreen';
import CarteraScreen from './CarteraScreen';
import AdminUsuariosScreen from './AdminUsuariosScreen';
import AdminReportesScreen from './AdminReportesScreen';
import AdminSupervisionScreen from './AdminSupervisionScreen';
import AdminGestionScreen from './AdminGestionScreen';
import AdminAdminScreen from './AdminAdminScreen';
import AdminCategoriaScreen from './AdminCategoriaScreen';

export default function Menu() {
  const [screen, setScreen] = useState('Menu');

  switch (screen) {
    case 'RS':
      return <RegistroScreen />;
    case 'LMS':
      return <LoginMiembroScreen />;
    case 'LAS':
      return <LoginAdminScreen />;
    case 'HS':
      return <MisHabilidadesScreen />;
    case 'EHS':
      return <EditarHabilidadScreen />;
    case 'PS':
      return <PublicarServicioScreen />;
    case 'SS':
      return <ServiciosScreen />;
    case 'FS':
      return <FavoritosScreen />;
    case 'SI':
      return <SolicitudIntercambioScreen />;
    case 'SR':
      return <SolicitudesRecibidasScreen />;
    case 'IN':
      return <IntercambioScreen />;
    case 'MC':
      return <MisCalificacionesScreen />;
    case 'CS':
      return <CarteraScreen />;
    case 'AUS':
      return <AdminUsuariosScreen />;
    case 'ARS':
      return <AdminReportesScreen />;
    case 'AS':
      return <AdminSupervisionScreen />;
    case 'AG':
      return <AdminGestionScreen />;
    case 'ACA':
      return <AdminCategoriaScreen />;
    case 'AAA':
      return <AdminAdminScreen />;
    case 'Menu':
    default:
      return (
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.titulo}>Menú de Interfaces</Text>

          <Text style={styles.seccion}>Acceso</Text>
          <Button title="Registro" onPress={() => setScreen('RS')} />
          <Button title="Login Miembro" onPress={() => setScreen('LMS')} />
          <Button title="Login Admin" onPress={() => setScreen('LAS')} />

          <Text style={styles.seccion}>Miembro</Text>
          <Button title="Mis Habilidades" onPress={() => setScreen('HS')} />
          <Button title="Editar Habilidad" onPress={() => setScreen('EHS')} />
          <Button title="Publicar Servicio" onPress={() => setScreen('PS')} />
          <Button title="Servicios" onPress={() => setScreen('SS')} />
          <Button title="Favoritos" onPress={() => setScreen('FS')} />
          <Button title="Enviar Solicitud" onPress={() => setScreen('SI')} />
          <Button title="Solicitudes Recibidas" onPress={() => setScreen('SR')} />
          <Button title="Intercambio" onPress={() => setScreen('IN')} />
          <Button title="Mis Calificaciones" onPress={() => setScreen('MC')} />
          <Button title="Cartera" onPress={() => setScreen('CS')} />

          <Text style={styles.seccion}>Admin</Text>
          <Button title="Usuarios" onPress={() => setScreen('AUS')} />
          <Button title="Reportes" onPress={() => setScreen('ARS')} />
          <Button title="Supervisión" onPress={() => setScreen('AS')} />
          <Button title="Gestión de Categorías" onPress={() => setScreen('AG')} />
          <Button title="Administradores" onPress={() => setScreen('AAA')} />
          <Button title="Categorías" onPress={() => setScreen('ACA')} />
        </ScrollView>
      );
  }
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    alignItems: 'center',
    paddingTop: 60,
    paddingBottom: 30,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  seccion: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#006B49',
    marginTop: 14,
    marginBottom: 4,
  },
});
