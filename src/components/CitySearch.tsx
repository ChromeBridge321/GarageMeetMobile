import React, { useState, useCallback } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Searchbar, List, Surface, Text } from 'react-native-paper';
import { CitiesREST } from '../types';
import { ApiService } from '../services/api';

interface CitySearchProps {
  onCitySelect: (city: CitiesREST) => void;
  loading?: boolean;
}

export const CitySearch: React.FC<CitySearchProps> = ({ onCitySelect, loading = false }) => {
  const [query, setQuery] = useState('');
  const [cities, setCities] = useState<CitiesREST[]>([]);
  const [searching, setSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const searchCities = useCallback(async (searchQuery: string) => {
    if (searchQuery.length < 2) {
      setCities([]);
      setShowResults(false);
      return;
    }

    setSearching(true);
    try {
      const results = await ApiService.searchCitiesByName(searchQuery);
      // Limitar a 10 resultados para mejor rendimiento
      setCities(results.slice(0, 10));
      setShowResults(true);
    } catch (error) {
      console.error('Error searching cities:', error);
      setCities([]);
    } finally {
      setSearching(false);
    }
  }, []);

  const handleQueryChange = (searchQuery: string) => {
    setQuery(searchQuery);
    
    // Debounce the search
    const timeoutId = setTimeout(() => {
      searchCities(searchQuery);
    }, 300);

    return () => clearTimeout(timeoutId);
  };

  const handleCitySelect = (city: CitiesREST) => {
    setQuery(city.name);
    setShowResults(false);
    onCitySelect(city);
  };

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Busca talleres cerca de ti"
        onChangeText={handleQueryChange}
        value={query}
        loading={searching || loading}
        style={styles.searchbar}
        inputStyle={styles.searchInput}
        iconColor="#666"
        placeholderTextColor="#999"
      />
      
      {showResults && cities.length > 0 && (
        <Surface style={styles.resultsContainer} elevation={4}>
          <ScrollView 
            style={styles.scrollView}
            nestedScrollEnabled={true}
            showsVerticalScrollIndicator={true}
            keyboardShouldPersistTaps="handled"
          >
            {cities.map((city, index) => (
              <List.Item
                key={`${city.cities_id}-${city.states_id}`}
                title={city.name}
                description={city.state_name}
                left={() => <List.Icon icon="map-marker" color="#4CAF50" />}
                onPress={() => handleCitySelect(city)}
                style={[
                  styles.cityItem,
                  index === cities.length - 1 && { borderBottomWidth: 0 }
                ]}
                titleStyle={{ fontSize: 16, fontWeight: '500' }}
                descriptionStyle={{ fontSize: 14, color: '#666' }}
              />
            ))}
            {cities.length === 10 && (
              <View style={styles.moreResultsContainer}>
                <Text style={styles.moreResultsText}>
                  Escribe más letras para refinar la búsqueda
                </Text>
              </View>
            )}
          </ScrollView>
        </Surface>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    zIndex: 1000,
  },
  searchbar: {
    backgroundColor: '#f5f5f5',
    elevation: 2,
    borderRadius: 12,
    marginHorizontal: 0,
  },
  searchInput: {
    fontSize: 16,
    textAlign: 'left',
  },
  resultsContainer: {
    maxHeight: 250,
    backgroundColor: 'white',
    elevation: 4,
    borderRadius: 8,
    marginTop: 4,
    marginHorizontal: 0,
    overflow: 'hidden',
  },
  scrollView: {
    maxHeight: 250,
  },
  cityItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  moreResultsContainer: {
    padding: 12,
    backgroundColor: '#f8f9fa',
    alignItems: 'center',
  },
  moreResultsText: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
    textAlign: 'center',
  },
});
