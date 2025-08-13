import axios from 'axios';
import { CitiesREST, MechanicalREST, AppointmentData } from '../types';
import { API_CONFIG, API_ENDPOINTS } from '../config/api';

const api = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  // Configuración adicional para manejar posibles problemas de red
  validateStatus: (status) => status < 500, // Acepta códigos de estado < 500
});

// Interceptor para logging de requests
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Interceptor para logging de responses
api.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('API Response Error:', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      url: error.config?.url,
      message: error.message
    });
    return Promise.reject(error);
  }
);

export class ApiService {
  // Servicio para buscar ciudades
  static async searchCitiesByName(query: string): Promise<CitiesREST[]> {
    try {
      const response = await api.get(API_ENDPOINTS.CITIES_SEARCH, {
        params: { query }
      });
      // Manejar ambos formatos de respuesta (directo o con estructura data)
      return response.data.data || response.data;
    } catch (error) {
      console.error('Error searching cities:', error);
      throw error;
    }
  }

  // Servicio para obtener talleres por ciudad
  static async getMechanicalWorkshopsByCity(
    stateId: number, 
    cityId: number
  ): Promise<MechanicalREST[]> {
    try {
      // Usar el cityId como parámetro de ruta en lugar de query parameter
      const response = await api.get(`${API_ENDPOINTS.MECHANICAL_WORKSHOPS}/${cityId}`);
      // La API de producción devuelve { message: string, data: array }
      return response.data.data || response.data;
    } catch (error) {
      console.error('Error fetching mechanical workshops:', error);
      throw error;
    }
  }

  // Servicio para crear cita
  static async requestAppointment(appointmentData: AppointmentData): Promise<any> {
    try {
      const response = await api.post(API_ENDPOINTS.APPOINTMENTS, appointmentData);
      // Manejar ambos formatos de respuesta (directo o con estructura data)
      return response.data.data || response.data;
    } catch (error) {
      console.error('Error creating appointment:', error);
      throw error;
    }
  }
}
