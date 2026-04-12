import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing, typography } from '../theme';

type StateActionProps = {
  label?: string;
  onPress?: () => void;
};

type LoadingStateProps = {
  title?: string;
  message?: string;
};

type EmptyStateProps = LoadingStateProps & StateActionProps;
type ErrorStateProps = LoadingStateProps & StateActionProps;

export function LoadingState({
  title = 'Chargement',
  message = 'Les informations sont en cours de preparation.',
}: LoadingStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

export function EmptyState({
  title = 'Aucun contenu',
  message = 'Cette section ne contient encore aucune donnee.',
  label,
  onPress,
}: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {label && onPress ? (
        <Pressable onPress={onPress} style={styles.button}>
          <Text style={styles.buttonLabel}>{label}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export function ErrorState({
  title = 'Une erreur est survenue',
  message = 'Le contenu n a pas pu etre charge.',
  label,
  onPress,
}: ErrorStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {label && onPress ? (
        <Pressable onPress={onPress} style={styles.button}>
          <Text style={styles.buttonLabel}>{label}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing[5],
    alignItems: 'center',
    gap: spacing[2],
  },
  title: {
    ...typography.textStyles.subtitle,
    fontFamily: typography.fontFamilies.heading,
    textAlign: 'center',
  },
  message: {
    ...typography.textStyles.body,
    color: colors.mutedText,
    textAlign: 'center',
  },
  button: {
    marginTop: spacing[2],
    borderRadius: radii.pill,
    backgroundColor: colors.brand[600],
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[2],
  },
  buttonLabel: {
    ...typography.textStyles.label,
    color: colors.surface,
  },
});
