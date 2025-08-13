import React, { useState } from 'react';
import { View, StyleSheet, FlatList, RefreshControl } from 'react-native';
import {
  Text,
  Surface,
  ActivityIndicator,
  Snackbar,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CitySearch } from '../components/CitySearch';
import { MechanicalCard } from '../components/MechanicalCard';
import { AppointmentModal } from '../components/AppointmentModal';
import { CitiesREST, MechanicalREST } from '../types';
import { ApiService } from '../services/api';

export const SearchScreen: React.FC = () => {
  const [mechanicals, setMechanicals] = useState<MechanicalREST[]>([]);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCity, setSelectedCity] = useState<CitiesREST | null>(null);
  const [error, setError] = useState<string>('');
  const [showSnackbar, setShowSnackbar] = useState(false);
  
  // Modal state
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedMechanicalId, setSelectedMechanicalId] = useState<number | null>(null);
  const [selectedMechanicalName, setSelectedMechanicalName] = useState<string>('');

  const searchMechanicals = async (city: CitiesREST) => {
    setLoading(true);
    setError('');
    
    try {
      const results = await ApiService.getMechanicalWorkshopsByCity(
        city.states_id,
        city.cities_id
      );
      
      // Validar que results sea un array válido
      const validResults = Array.isArray(results) ? results.filter(item => item && typeof item === 'object') : [];
      
      setMechanicals(validResults);
      setSelectedCity(city);
      
      if (validResults.length === 0) {
        setError('No se encontraron talleres en esta ubicación');
        setShowSnackbar(true);
      }
    } catch (err) {
      console.error('Error searching mechanicals:', err);
      setError('Error al buscar talleres. Verifica tu conexión.');
      setShowSnackbar(true);
      setMechanicals([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    if (!selectedCity) return;
    
    setRefreshing(true);
    try {
      await searchMechanicals(selectedCity);
    } finally {
      setRefreshing(false);
    }
  };

  const handleScheduleAppointment = (mechanicalId: number, mechanicalName: string) => {
    setSelectedMechanicalId(mechanicalId);
    setSelectedMechanicalName(mechanicalName);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setSelectedMechanicalId(null);
    setSelectedMechanicalName('');
  };

  const renderMechanicalCard = ({ item }: { item: MechanicalREST }) => (
    <MechanicalCard
      mechanical={item}
      onScheduleAppointment={(id) => handleScheduleAppointment(id, item?.name || 'Taller sin nombre')}
    />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text variant="headlineSmall" style={styles.emptyTitle}>
        🔍 Busca talleres cerca de ti
      </Text>
      <Text variant="bodyLarge" style={styles.emptySubtitle}>
        Introduce una ciudad o estado para encontrar talleres mecánicos disponibles
      </Text>
    </View>
  );

  const renderLoadingState = () => (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" />
      <Text style={styles.loadingText}>Buscando talleres...</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <Surface style={styles.header} elevation={2}>
        <Text variant="headlineMedium" style={styles.headerTitle}>
          🔧 GarageMeet
        </Text>
        <Text variant="titleMedium" style={styles.headerSubtitle}>
          Encuentra tu taller mecánico ideal
        </Text>
      </Surface>

      {/* Search Section */}
      <View style={styles.searchSection}>
        <CitySearch onCitySelect={searchMechanicals} loading={loading} />
        
        {selectedCity && (
          <Text variant="bodyMedium" style={styles.searchResult}>
            📍 Mostrando talleres en: {selectedCity.name}
          </Text>
        )}
      </View>

      {/* Results Section */}
      <View style={styles.resultsContainer}>
        {loading ? (
          renderLoadingState()
        ) : (
          <FlatList
            data={mechanicals}
            renderItem={renderMechanicalCard}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={handleRefresh}
                colors={['#e74c3c']}
              />
            }
            ListEmptyComponent={renderEmptyState}
            contentContainerStyle={
              mechanicals.length === 0 ? styles.emptyContainer : styles.listContainer
            }
          />
        )}
      </View>

      {/* Appointment Modal */}
      <AppointmentModal
        visible={modalVisible}
        onDismiss={handleCloseModal}
        mechanicalId={selectedMechanicalId}
        mechanicalName={selectedMechanicalName}
      />

      {/* Error Snackbar */}
      <Snackbar
        visible={showSnackbar}
        onDismiss={() => setShowSnackbar(false)}
        duration={4000}
        action={{
          label: 'Cerrar',
          onPress: () => setShowSnackbar(false),
        }}
      >
        {error}
      </Snackbar>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#2c3e50',
    padding: 20,
    paddingBottom: 24,
  },
  headerTitle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
  },
  headerSubtitle: {
    color: '#ecf0f1',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  searchSection: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: 'white',
    elevation: 1,
  },
  searchResult: {
    marginTop: 8,
    color: '#666',
    textAlign: 'center',
  },
  resultsContainer: {
    flex: 1,
  },
  listContainer: {
    paddingBottom: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  emptyState: {
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    textAlign: 'center',
    marginBottom: 12,
    color: '#2c3e50',
  },
  emptySubtitle: {
    textAlign: 'center',
    color: '#666',
    lineHeight: 24,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  loadingText: {
    marginTop: 16,
    color: '#666',
    fontSize: 16,
  },
});
