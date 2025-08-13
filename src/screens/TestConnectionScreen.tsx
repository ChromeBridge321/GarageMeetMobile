import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Button, Text, Card } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ApiTest } from '../components/ApiTest';

export const TestConnectionScreen: React.FC = () => {
  const [result, setResult] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const testConnection = async () => {
    setLoading(true);
    setResult('Probando conexión a producción...');

    try {
      // Primero probamos una conexión básica
      const response = await fetch('https://api.garagemeet.site', {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        setResult(`✅ Servidor de producción accesible\nStatus: ${response.status}`);
      } else {
        setResult(`⚠️ Servidor responde pero con error\nStatus: ${response.status}\nStatusText: ${response.statusText}`);
      }
    } catch (error: any) {
      setResult(`❌ Error de conexión a producción:\n${error.message}\n\nPosibles causas:\n- Problema de CORS\n- Certificado SSL\n- Firewall de red`);
    } finally {
      setLoading(false);
    }
  };

  const testAPI = async () => {
    setLoading(true);
    setResult('Probando API de producción...');

    try {
      const response = await fetch('https://api.garagemeet.site/api/cities/search?query=Aguascalientes', {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        const data = await response.json();
        setResult(`✅ API de producción funciona!\nCiudades encontradas: ${JSON.stringify(data, null, 2)}`);
      } else {
        const errorText = await response.text();
        setResult(`⚠️ API responde con error\nStatus: ${response.status}\nResponse: ${errorText.substring(0, 300)}`);
      }
    } catch (error: any) {
      setResult(`❌ Error en API de producción:\n${error.message}\n\n${error.stack ? error.stack.substring(0, 200) : 'No stack trace'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Card style={styles.card}>
          <Card.Content>
            <Text variant="headlineSmall" style={styles.title}>
              🔧 Test de Conexión
            </Text>
            
            <View style={styles.buttonContainer}>
              <Button
                mode="contained"
                onPress={testConnection}
                disabled={loading}
                style={styles.button}
              >
                Probar Servidor
              </Button>
              
              <Button
                mode="contained"
                onPress={testAPI}
                disabled={loading}
                style={styles.button}
              >
                Probar API
              </Button>
            </View>

            {result ? (
              <Card style={styles.resultCard}>
                <Card.Content>
                  <Text variant="bodyMedium" style={styles.result}>
                    {result}
                  </Text>
                </Card.Content>
              </Card>
            ) : null}
          </Card.Content>
        </Card>

        <Card style={[styles.card, { marginTop: 16 }]}>
          <Card.Content>
            <Text variant="headlineSmall" style={styles.title}>
              🧪 Pruebas Avanzadas de API
            </Text>
            <ApiTest />
          </Card.Content>
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  card: {
    backgroundColor: 'white',
  },
  title: {
    textAlign: 'center',
    marginBottom: 20,
  },
  buttonContainer: {
    gap: 12,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#e74c3c',
  },
  resultCard: {
    backgroundColor: '#f8f9fa',
  },
  result: {
    fontFamily: 'monospace',
    fontSize: 12,
  },
});
