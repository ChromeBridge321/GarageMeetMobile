import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import {
  Modal,
  Portal,
  Text,
  TextInput,
  Button,
  HelperText,
  ActivityIndicator,
} from 'react-native-paper';
import { AppointmentFormData, AppointmentData } from '../types';
import { ApiService } from '../services/api';

interface AppointmentModalProps {
  visible: boolean;
  onDismiss: () => void;
  mechanicalId: number | null;
  mechanicalName?: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  visible,
  onDismiss,
  mechanicalId,
  mechanicalName,
}) => {
  const [formData, setFormData] = useState<AppointmentFormData>({
    client_name: '',
    client_email: '',
    client_phone: '',
    description: '',
  });
  const [errors, setErrors] = useState<Partial<AppointmentFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Reset form when modal opens/closes
  useEffect(() => {
    if (!visible) {
      setFormData({
        client_name: '',
        client_email: '',
        client_phone: '',
        description: '',
      });
      setErrors({});
      setIsSubmitting(false);
    }
  }, [visible]);

  const validateForm = (): boolean => {
    const newErrors: Partial<AppointmentFormData> = {};

    if (!formData.client_name.trim() || formData.client_name.length < 2) {
      newErrors.client_name = 'El nombre es requerido (mínimo 2 caracteres)';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.client_email.trim() || !emailRegex.test(formData.client_email)) {
      newErrors.client_email = 'Ingresa un correo electrónico válido';
    }

    if (!formData.client_phone.trim() || formData.client_phone.length < 10) {
      newErrors.client_phone = 'Ingresa un teléfono válido (mínimo 10 dígitos)';
    }

    if (!formData.description.trim() || formData.description.length < 10) {
      newErrors.description = 'La descripción es requerida (mínimo 10 caracteres)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm() || !mechanicalId || isSubmitting) return;

    setIsSubmitting(true);

    try {
      const appointmentData: AppointmentData = {
        mechanical_workshops_id: mechanicalId,
        client_name: formData.client_name.trim(),
        client_email: formData.client_email.trim(),
        client_phone: formData.client_phone.trim(),
        description: formData.description.trim(),
        created_by: 'app',
      };

      await ApiService.requestAppointment(appointmentData);
      
      Alert.alert(
        'Éxito',
        'Cita agendada exitosamente. Pronto recibirás un correo de confirmación.',
        [{ text: 'OK', onPress: onDismiss }]
      );
    } catch (error) {
      console.error('Error creating appointment:', error);
      Alert.alert(
        'Error',
        'No se pudo agendar la cita. Por favor, inténtalo de nuevo.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateFormData = (field: keyof AppointmentFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        contentContainerStyle={styles.modalContainer}
      >
        <ScrollView showsVerticalScrollIndicator={false}>
          <Text variant="headlineSmall" style={styles.title}>
            Agendar Cita
          </Text>
          
          {mechanicalName && (
            <Text variant="bodyMedium" style={styles.subtitle}>
              Taller: {mechanicalName}
            </Text>
          )}

          {isSubmitting && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" />
              <Text style={styles.loadingText}>Procesando tu solicitud...</Text>
            </View>
          )}

          <View style={[styles.formContainer, isSubmitting && styles.disabled]}>
            {/* Nombre completo */}
            <TextInput
              label="Nombre Completo *"
              value={formData.client_name}
              onChangeText={(text) => updateFormData('client_name', text)}
              mode="outlined"
              style={styles.input}
              disabled={isSubmitting}
              error={!!errors.client_name}
            />
            <HelperText type="error" visible={!!errors.client_name}>
              {errors.client_name}
            </HelperText>

            {/* Email */}
            <TextInput
              label="Correo Electrónico *"
              value={formData.client_email}
              onChangeText={(text) => updateFormData('client_email', text)}
              mode="outlined"
              style={styles.input}
              disabled={isSubmitting}
              keyboardType="email-address"
              autoCapitalize="none"
              error={!!errors.client_email}
            />
            <HelperText type="error" visible={!!errors.client_email}>
              {errors.client_email}
            </HelperText>

            {/* Teléfono */}
            <TextInput
              label="Teléfono *"
              value={formData.client_phone}
              onChangeText={(text) => updateFormData('client_phone', text)}
              mode="outlined"
              style={styles.input}
              disabled={isSubmitting}
              keyboardType="phone-pad"
              error={!!errors.client_phone}
            />
            <HelperText type="error" visible={!!errors.client_phone}>
              {errors.client_phone}
            </HelperText>

            {/* Descripción */}
            <TextInput
              label="Descripción del Servicio *"
              value={formData.description}
              onChangeText={(text) => updateFormData('description', text)}
              mode="outlined"
              style={styles.input}
              disabled={isSubmitting}
              multiline
              numberOfLines={4}
              placeholder="Describe el servicio que necesitas..."
              error={!!errors.description}
            />
            <HelperText type="error" visible={!!errors.description}>
              {errors.description}
            </HelperText>
          </View>

          {/* Botones */}
          <View style={styles.buttonContainer}>
            <Button
              mode="outlined"
              onPress={onDismiss}
              style={styles.cancelButton}
              disabled={isSubmitting}
            >
              Cancelar
            </Button>
            <Button
              mode="contained"
              onPress={handleSubmit}
              style={styles.submitButton}
              disabled={isSubmitting}
              loading={isSubmitting}
            >
              {isSubmitting ? 'Agendando...' : 'Agendar Cita'}
            </Button>
          </View>
        </ScrollView>
      </Modal>
    </Portal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 12,
    padding: 20,
    maxHeight: '90%',
  },
  title: {
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 20,
    color: '#666',
    fontStyle: 'italic',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  loadingText: {
    marginLeft: 8,
    color: '#666',
  },
  formContainer: {
    gap: 8,
  },
  disabled: {
    opacity: 0.6,
  },
  input: {
    backgroundColor: 'white',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 12,
  },
  cancelButton: {
    flex: 1,
  },
  submitButton: {
    flex: 1,
    backgroundColor: '#e74c3c',
  },
});
