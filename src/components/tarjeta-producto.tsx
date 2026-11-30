import { StyleSheet } from 'react-native';

import { BotonCantidad } from '@/components/boton-cantidad';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { formatearCOP } from '@/utils/formato';

type TarjetaProductoProps = {
  nombre: string;
  precio: number;
  cantidad: number;
  onSumar: () => void;
  onRestar: () => void;
};

/** Tarjeta con el nombre, precio y controles de cantidad de un producto. */
export function TarjetaProducto({ nombre, precio, cantidad, onSumar, onRestar }: TarjetaProductoProps) {
  return (
    <ThemedView style={styles.card}>
      <ThemedText type="defaultSemiBold">{nombre}</ThemedText>
      <ThemedText style={styles.precio}>{formatearCOP(precio)}</ThemedText>

      <ThemedView style={styles.controles}>
        <BotonCantidad simbolo="-" onPress={onRestar} deshabilitado={cantidad === 0} />
        <ThemedText style={styles.cantidadTexto}>{cantidad}</ThemedText>
        <BotonCantidad simbolo="+" onPress={onSumar} />
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  card: { padding: 20, borderRadius: 10, width: '100%', alignItems: 'center', borderWidth: 1, borderColor: '#ccc' },
  precio: { fontSize: 16, opacity: 0.7, marginVertical: 10 },
  controles: { flexDirection: 'row', alignItems: 'center', gap: 15, backgroundColor: 'transparent' },
  cantidadTexto: { fontSize: 18, marginHorizontal: 10 },
});
