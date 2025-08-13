// Configuración de la API
// Cambia esta URL por la URL de tu servidor en producción
export const API_CONFIG = {
  // Para dispositivos móviles en la misma red WiFi
  //BASE_URL: 'http://192.168.0.214:8000/api',
  
  // Para desarrollo local (solo navegadores)
  // BASE_URL: 'http://localhost:8000/api',
  
  // Para producción, reemplaza con tu URL real
  BASE_URL: 'https://api.garagemeet.site/api',

  TIMEOUT: 10000,
};

// Endpoints de la API
export const API_ENDPOINTS = {
  CITIES_SEARCH: '/cities/search',
  MECHANICAL_WORKSHOPS: '/mechanical-workshops/by-city',
  APPOINTMENTS: '/appointments/request',
};
