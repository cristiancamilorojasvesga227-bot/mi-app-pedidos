import { StyleSheet, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/themed-text';

type BotonCantidadProps = {
  simbolo: '+' | '-';
  onPress: () => void;
  deshabilitado?: boolean;
};

/** Botón verde reutilizable para sumar o restar unidades. */
export function BotonCantidad({ simbolo, onPress, deshabilitado = false }: BotonCantidadProps) {
  return (
    <TouchableOpacity
      style={[styles.boton, deshabilitado && styles.deshabilitado]}
      onPress={onPress}
      disabled={deshabilitado}
      accessibilityRole="button"
      accessibilityLabel={simbolo === '+' ? 'Agregar una unidad' : 'Quitar una unidad'}>
      {/* El color blanco es intencional: el botón siempre es verde en ambos temas */}
      <ThemedText style={styles.textoBoton}>{simbolo}</ThemedText>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  boton: { backgroundColor: '#2e7d32', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 5 },
  deshabilitado: { opacity: 0.4 },
  textoBoton: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
