import { useState } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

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

      <ThemedView style={styles.card}>
        <ThemedText type="defaultSemiBold">Hamburguesa Clásica</ThemedText>
        <ThemedText style={styles.precio}>$ {PRECIO_HAMBURGUESA} COP</ThemedText>

        <ThemedView style={styles.controles}>
          <TouchableOpacity style={styles.boton} onPress={restar}>
            <ThemedText style={styles.textoBoton}>-</ThemedText>
          </TouchableOpacity>

          <ThemedText style={styles.cantidadTexto}>{cantidad}</ThemedText>

          <TouchableOpacity style={styles.boton} onPress={sumar}>
            <ThemedText style={styles.textoBoton}>+</ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </ThemedView>

      <ThemedView style={styles.resumenCard}>
        <ThemedText type="defaultSemiBold">Resumen del Pedido</ThemedText>
        <ThemedText>Cantidad total: {cantidad}</ThemedText>
        <ThemedText>Total a pagar: $ {cantidad * PRECIO_HAMBURGUESA} COP</ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  titulo: { marginBottom: 20, textAlign: 'center' },
  card: { padding: 20, borderRadius: 10, width: '100%', alignItems: 'center', borderWidth: 1, borderColor: '#ccc' },
  precio: { fontSize: 16, opacity: 0.7, marginVertical: 10 },
  controles: { flexDirection: 'row', alignItems: 'center', gap: 15, backgroundColor: 'transparent' },
  boton: { backgroundColor: '#2e7d32', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 5 },
  textoBoton: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  cantidadTexto: { fontSize: 18, marginHorizontal: 10 },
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
