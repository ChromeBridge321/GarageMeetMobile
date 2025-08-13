import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { ApiService } from '../services/api';

export const ApiTest: React.FC = () => {
  const [testResults, setTestResults] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const addResult = (message: string) => {
    setTestResults(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  const testCitiesSearch = async () => {
    setIsLoading(true);
    addResult('🔍 Probando búsqueda de ciudades...');
    try {
      const cities = await ApiService.searchCitiesByName('Aguascalientes');
      addResult(`✅ Ciudades encontradas: ${cities.length}`);
      if (cities.length > 0) {
        addResult(`Primera ciudad: ${cities[0].name} (ID: ${cities[0].cities_id})`);
      }
    } catch (error: any) {
      addResult(`❌ Error en búsqueda de ciudades: ${error.message}`);
      console.error('Cities test error:', error);
    }
    setIsLoading(false);
  };

  const testMechanicalWorkshops = async () => {
    setIsLoading(true);
    addResult('🔧 Probando búsqueda de talleres...');
    try {
      // Usar cityId 1 (Aguascalientes)
      const workshops = await ApiService.getMechanicalWorkshopsByCity(1, 1);
      addResult(`✅ Talleres encontrados: ${workshops.length}`);
      if (workshops.length > 0) {
        addResult(`Primer taller: ${workshops[0].name || 'Sin nombre'}`);
      } else {
        addResult('ℹ️ No hay talleres registrados para esta ciudad');
      }
    } catch (error: any) {
      addResult(`❌ Error en búsqueda de talleres: ${error.message}`);
      console.error('Workshops test error:', error);
    }
    setIsLoading(false);
  };

  const testAppointmentCreation = async () => {
    setIsLoading(true);
    addResult('📅 Probando creación de cita...');
    try {
      const appointmentData = {
        mechanical_workshops_id: 1,
        client_name: 'Usuario Prueba',
        client_email: 'prueba@test.com',
        client_phone: '1234567890',
        description: 'Mantenimiento preventivo para Toyota Corolla 2020 - PRUEBA API',
        created_by: 'mobile_app_test'
      };
      
      const result = await ApiService.requestAppointment(appointmentData);
      addResult(`✅ Cita creada exitosamente`);
      addResult(`Resultado: ${JSON.stringify(result).substring(0, 100)}...`);
    } catch (error: any) {
      addResult(`❌ Error en creación de cita: ${error.message}`);
      console.error('Appointment test error:', error);
    }
    setIsLoading(false);
  };

  const clearResults = () => {
    setTestResults([]);
  };

  const runAllTests = async () => {
    clearResults();
    addResult('🚀 Iniciando pruebas de API...');
    await testCitiesSearch();
    await new Promise(resolve => setTimeout(resolve, 1000)); // Esperar 1 segundo
    await testMechanicalWorkshops();
    await new Promise(resolve => setTimeout(resolve, 1000)); // Esperar 1 segundo
    // No ejecutar test de citas automáticamente para evitar spam
    addResult('✨ Pruebas básicas completadas');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pruebas de API</Text>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.button, styles.primaryButton]} 
          onPress={runAllTests}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>
            {isLoading ? 'Ejecutando...' : 'Ejecutar Pruebas Básicas'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.secondaryButton]} 
          onPress={testCitiesSearch}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>Probar Ciudades</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.secondaryButton]} 
          onPress={testMechanicalWorkshops}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>Probar Talleres</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.warningButton]} 
          onPress={() => {
            Alert.alert(
              'Confirmar',
              '¿Estás seguro de que quieres crear una cita de prueba?',
              [
                { text: 'Cancelar', style: 'cancel' },
                { text: 'Sí', onPress: testAppointmentCreation }
              ]
            );
          }}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>Probar Cita (CUIDADO)</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.clearButton]} 
          onPress={clearResults}
        >
          <Text style={styles.buttonText}>Limpiar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.resultContainer}>
        {testResults.map((result, index) => (
          <Text key={index} style={styles.resultText}>
            {result}
          </Text>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  buttonContainer: {
    marginBottom: 20,
  },
  button: {
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#007bff',
  },
  secondaryButton: {
    backgroundColor: '#6c757d',
  },
  warningButton: {
    backgroundColor: '#dc3545',
  },
  clearButton: {
    backgroundColor: '#28a745',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  resultContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    maxHeight: 400,
  },
  resultText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 5,
    lineHeight: 20,
  },
});
