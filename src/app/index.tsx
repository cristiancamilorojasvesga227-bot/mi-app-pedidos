import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Mi App de Pedidos</Text>

      <View style={styles.card}>
        <Text style={styles.nombreProducto}>Hamburguesa Clásica</Text>
        <Text style={styles.precio}>$ 18000 COP</Text>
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
});
