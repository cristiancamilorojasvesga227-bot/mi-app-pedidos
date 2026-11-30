import { SymbolView } from 'expo-symbols';
import { Platform, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ExternalLink } from '@/components/external-link';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Collapsible } from '@/components/ui/collapsible';
import { WebBadge } from '@/components/web-badge';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export default function AcercaDeScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const insets = {
    ...safeAreaInsets,
    bottom: safeAreaInsets.bottom + BottomTabInset + Spacing.three,
  };
  const theme = useTheme();

  const contentPlatformStyle = Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    web: {
      paddingTop: Spacing.six,
      paddingBottom: Spacing.four,
    },
  });

  return (
    <ScrollView
      style={[styles.scrollView, { backgroundColor: theme.background }]}
      contentInset={insets}
      contentContainerStyle={[styles.contentContainer, contentPlatformStyle]}>
      <ThemedView style={styles.container}>
        <ThemedView style={styles.titleContainer}>
          <ThemedText type="subtitle">Acerca de</ThemedText>
          <ThemedText style={styles.centerText} themeColor="textSecondary">
            Taller SENA ADSO: app de pedidos{'\n'}con React Native y Expo.
          </ThemedText>

          <ExternalLink href="https://docs.expo.dev" asChild>
            <Pressable style={({ pressed }) => pressed && styles.pressed}>
              <ThemedView type="backgroundElement" style={styles.linkButton}>
                <ThemedText type="link">Documentación de Expo</ThemedText>
                <SymbolView
                  tintColor={theme.text}
                  name={{ ios: 'arrow.up.right.square', android: 'link', web: 'link' }}
                  size={12}
                />
              </ThemedView>
            </Pressable>
          </ExternalLink>
        </ThemedView>

        <ThemedView style={styles.sectionsWrapper}>
          <Collapsible title="Parte 1: View y Text">
            <ThemedText type="small">
              La primera versión de la pantalla usó solo los componentes básicos{' '}
              <ThemedText type="code">View</ThemedText> y <ThemedText type="code">Text</ThemedText>{' '}
              con colores fijos definidos en <ThemedText type="code">StyleSheet</ThemedText>.
            </ThemedText>
          </Collapsible>

          <Collapsible title="Parte 2: ThemedView y ThemedText">
            <ThemedText type="small">
              Luego se migró a <ThemedText type="code">ThemedView</ThemedText> y{' '}
              <ThemedText type="code">ThemedText</ThemedText>, que leen el esquema de color del
              sistema con <ThemedText type="code">useColorScheme()</ThemedText> y cambian
              automáticamente entre modo claro y oscuro.
            </ThemedText>
            <ExternalLink href="https://docs.expo.dev/develop/user-interface/color-themes/">
              <ThemedText type="linkPrimary">Más información</ThemedText>
            </ExternalLink>
          </Collapsible>

          <Collapsible title="Estado con useState">
            <ThemedText type="small">
              La cantidad de hamburguesas se guarda con el hook{' '}
              <ThemedText type="code">useState</ThemedText>. El total se calcula con números
              (cantidad × 18000) y solo al mostrarlo se le da formato de pesos colombianos.
            </ThemedText>
          </Collapsible>

          <Collapsible title="Navegación con Expo Router">
            <ThemedText type="small">
              Cada archivo dentro de <ThemedText type="code">src/app/</ThemedText> es una pantalla:{' '}
              <ThemedText type="code">index.tsx</ThemedText> (Pedido) y{' '}
              <ThemedText type="code">explore.tsx</ThemedText> (Acerca de).
            </ThemedText>
            <ExternalLink href="https://docs.expo.dev/router/introduction">
              <ThemedText type="linkPrimary">Más información</ThemedText>
            </ExternalLink>
          </Collapsible>
        </ThemedView>
        {Platform.OS === 'web' && <WebBadge />}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  container: {
    maxWidth: MaxContentWidth,
    flexGrow: 1,
  },
  titleContainer: {
    gap: Spacing.three,
    alignItems: 'center',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.six,
  },
  centerText: {
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
  linkButton: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.two,
    borderRadius: Spacing.five,
    justifyContent: 'center',
    gap: Spacing.one,
    alignItems: 'center',
  },
  sectionsWrapper: {
    gap: Spacing.five,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
  },
});
