import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppContext } from '../context';
import { colors, radii, spacing, shadows, typography } from '../theme';

type ScreenContainerProps = {
  title: string;
  description: string;
  children?: ReactNode;
};

export function ScreenContainer({ title, description, children }: ScreenContainerProps) {
  const { appName } = useAppContext();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.card}>
        <Text style={styles.kicker}>{appName}</Text>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
    padding: spacing[4],
  },
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radii.xl,
    padding: spacing[6],
    justifyContent: 'center',
    ...shadows.sm,
  },
  kicker: {
    ...typography.textStyles.label,
    marginBottom: spacing[2],
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  title: {
    ...typography.textStyles.title,
    marginBottom: spacing[3],
  },
  description: {
    ...typography.textStyles.body,
    color: colors.mutedText,
  },
});
