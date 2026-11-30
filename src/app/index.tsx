import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { TarjetaProducto } from '@/components/tarjeta-producto';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { formatearCOP } from '@/utils/formato';

// Precio como número (no string) para que el cálculo del total sea correcto
const PRECIO_HAMBURGUESA = 18000;

export default function HomeScreen() {
  const [cantidad, setCantidad] = useState(0);

  // La cantidad nunca baja de 0
  const restar = () => setCantidad((actual) => Math.max(0, actual - 1));
  const sumar = () => setCantidad((actual) => actual + 1);

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="subtitle" style={styles.titulo}>
        Mi App de Pedidos
      </ThemedText>

      <TarjetaProducto
        nombre="Hamburguesa Clásica"
        precio={PRECIO_HAMBURGUESA}
        cantidad={cantidad}
        onSumar={sumar}
        onRestar={restar}
      />

      <ThemedView style={styles.resumenCard}>
        <ThemedText type="defaultSemiBold">Resumen del Pedido</ThemedText>
        <ThemedText>Cantidad total: {cantidad}</ThemedText>
        <ThemedText>Total a pagar: {formatearCOP(cantidad * PRECIO_HAMBURGUESA)}</ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  titulo: { marginBottom: 20, textAlign: 'center' },
  resumenCard: {
    marginTop: 20,
    padding: 15,
    borderRadius: 8,
    width: '100%',
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#2e7d32',
  },
});
