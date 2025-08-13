import React from 'react';
import { View, StyleSheet, Linking, Alert } from 'react-native';
import { Card, Text, Button, Chip, IconButton } from 'react-native-paper';
import { MechanicalREST } from '../types';

interface MechanicalCardProps {
  mechanical: MechanicalREST;
  onScheduleAppointment: (mechanicalId: number) => void;
}

export const MechanicalCard: React.FC<MechanicalCardProps> = ({
  mechanical,
  onScheduleAppointment,
}) => {
  // Validación temprana para evitar errores
  if (!mechanical) {
    return (
      <Card style={styles.card} elevation={3}>
        <Card.Content>
          <Text variant="bodyMedium" style={styles.errorText}>
            Error: Información del taller no disponible
          </Text>
        </Card.Content>
      </Card>
    );
  }
  const handleOpenMap = async () => {
    try {
      if (!mechanical?.google_maps_link) {
        Alert.alert('Error', 'Enlace de mapa no disponible');
        return;
      }
      const supported = await Linking.canOpenURL(mechanical.google_maps_link);
      if (supported) {
        await Linking.openURL(mechanical.google_maps_link);
      } else {
        Alert.alert('Error', 'No se puede abrir el enlace del mapa');
      }
    } catch (error) {
      Alert.alert('Error', 'No se puede abrir el enlace del mapa');
    }
  };

  const handlePhoneCall = async () => {
    try {
      if (!mechanical?.cellphone_number) {
        Alert.alert('Error', 'Número de teléfono no disponible');
        return;
      }
      const phoneUrl = `tel:${mechanical.cellphone_number}`;
      const supported = await Linking.canOpenURL(phoneUrl);
      if (supported) {
        await Linking.openURL(phoneUrl);
      } else {
        Alert.alert('Error', 'No se puede realizar la llamada');
      }
    } catch (error) {
      Alert.alert('Error', 'No se puede realizar la llamada');
    }
  };

  const handleEmail = async () => {
    try {
      if (!mechanical?.email) {
        Alert.alert('Error', 'Dirección de email no disponible');
        return;
      }
      const emailUrl = `mailto:${mechanical.email}`;
      const supported = await Linking.canOpenURL(emailUrl);
      if (supported) {
        await Linking.openURL(emailUrl);
      } else {
        Alert.alert('Error', 'No se puede abrir el cliente de correo');
      }
    } catch (error) {
      Alert.alert('Error', 'No se puede abrir el cliente de correo');
    }
  };

  return (
    <Card style={styles.card} elevation={3}>
      <Card.Content>
        {/* Header con nombre del taller */}
        <Text variant="headlineSmall" style={styles.title}>
          {mechanical?.name || 'Taller sin nombre'}
        </Text>

        {/* Chips de ubicación */}
        <View style={styles.locationContainer}>
          <Chip icon="map-marker" style={styles.chip} textStyle={styles.chipText}>
            {mechanical?.city?.name || ''}
          </Chip>
          <Chip icon="domain" style={styles.chip} textStyle={styles.chipText}>
            {mechanical?.state?.name || ''}
          </Chip>
        </View>

        {/* Información de contacto */}
        <View style={styles.contactContainer}>
          <View style={styles.contactItem}>
            <IconButton 
              icon="phone" 
              size={20} 
              iconColor="#4CAF50"
              onPress={handlePhoneCall}
            />
            <Text variant="bodyMedium" style={styles.contactText}>
              {mechanical?.cellphone_number || 'Teléfono no disponible'}
            </Text>
          </View>

          <View style={styles.contactItem}>
            <IconButton 
              icon="email" 
              size={20} 
              iconColor="#4CAF50"
              onPress={handleEmail}
            />
            <Text variant="bodyMedium" style={styles.contactText}>
              {mechanical?.email || 'Email no disponible'}
            </Text>
          </View>

          <View style={styles.contactItem}>
            <IconButton 
              icon="map-marker" 
              size={20} 
              iconColor="#4CAF50"
              onPress={handleOpenMap}
            />
            <Text variant="bodyMedium" style={styles.contactText}>
              {mechanical?.address || 'Dirección no disponible'}
            </Text>
          </View>
        </View>
      </Card.Content>

      {/* Botones de acción */}
      <Card.Actions style={styles.actions}>
        <Button
          mode="outlined"
          onPress={handleOpenMap}
          icon="map"
          style={styles.mapButton}
          contentStyle={styles.buttonContent}
        >
          Mapa
        </Button>
        <Button
          mode="contained"
          onPress={() => onScheduleAppointment(mechanical?.id || 0)}
          icon="calendar-plus"
          style={styles.appointmentButton}
          contentStyle={styles.buttonContent}
          disabled={!mechanical?.id}
        >
          Agendar Cita
        </Button>
      </Card.Actions>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
    backgroundColor: 'white',
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#2c3e50',
  },
  errorText: {
    textAlign: 'center',
    color: '#e74c3c',
    fontStyle: 'italic',
    padding: 16,
  },
  locationContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
    flexWrap: 'wrap',
  },
  chip: {
    backgroundColor: '#f0f0f0',
  },
  chipText: {
    fontSize: 12,
    color: '#666',
  },
  contactContainer: {
    gap: 8,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: -8,
  },
  contactText: {
    flex: 1,
    marginLeft: -8,
    color: '#555',
  },
  actions: {
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  mapButton: {
    flex: 0.45,
    borderColor: '#666',
  },
  appointmentButton: {
    flex: 0.45,
    backgroundColor: '#e74c3c',
  },
  buttonContent: {
    paddingVertical: 4,
  },
});
