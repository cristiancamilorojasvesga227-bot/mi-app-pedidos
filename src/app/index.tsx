import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function HomeScreen() {
  const [cantidad, setCantidad] = useState(0);

  // La cantidad nunca baja de 0
  const restar = () => setCantidad((actual) => Math.max(0, actual - 1));
  const sumar = () => setCantidad((actual) => actual + 1);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Mi App de Pedidos</Text>

      <View style={styles.card}>
        <Text style={styles.nombreProducto}>Hamburguesa Clásica</Text>
        <Text style={styles.precio}>$ 18000 COP</Text>

        <View style={styles.controles}>
          <TouchableOpacity style={styles.boton} onPress={restar}>
            <Text style={styles.textoBoton}>-</Text>
          </TouchableOpacity>

          <Text style={styles.cantidadTexto}>{cantidad}</Text>

          <TouchableOpacity style={styles.boton} onPress={sumar}>
            <Text style={styles.textoBoton}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', alignItems: 'center', justifyContent: 'center', padding: 20 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, color: '#333' },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 10, width: '100%', alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.1, elevation: 3 },
  nombreProducto: { fontSize: 18, fontWeight: '600', marginBottom: 5 },
  precio: { fontSize: 16, color: '#666', marginBottom: 15 },
  controles: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  boton: { backgroundColor: '#2e7d32', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 5 },
  textoBoton: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  cantidadTexto: { fontSize: 18, fontWeight: 'bold', marginHorizontal: 10 },
});
