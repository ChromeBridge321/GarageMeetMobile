export interface City {
  cities_id: number;
  name: string;
}

export interface State {
  states_id: number;
  name: string;
}

export interface CitiesREST {
  cities_id: number;
  states_id: number;
  name: string;
  state_name?: string;
}

export interface MechanicalREST {
  id: number;
  users_id: null;
  cities_id: number;
  states_id: number;
  name: string;
  cellphone_number: string;
  email: string;
  address: string;
  google_maps_link: string;
  state: State;
  city: City;
}

export interface AppointmentData {
  mechanical_workshops_id: number;
  client_name: string;
  client_phone: string;
  client_email: string;
  description: string;
  created_by: string;
}

export interface AppointmentFormData {
  client_name: string;
  client_email: string;
  client_phone: string;
  description: string;
}
