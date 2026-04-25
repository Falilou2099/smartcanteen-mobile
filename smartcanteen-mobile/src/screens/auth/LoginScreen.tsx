import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useAppContext } from '../../context';
import { colors, radii, shadows, spacing, typography } from '../../theme';

export function LoginScreen() {
  const { appName, authState, signIn } = useAppContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  async function handleSubmit() {
    const normalizedEmail = email.trim();

    if (!normalizedEmail || !password.trim()) {
      setFormError('Renseignez votre adresse e-mail et votre mot de passe.');
      return;
    }

    setFormError(null);
    await signIn({ email: normalizedEmail, password });
  }

  const isSubmitting = authState.status === 'loading';
  const errorMessage = formError ?? authState.error;

  return (
    <KeyboardAvoidingView
      behavior={Platform.select({ ios: 'padding', android: undefined })}
      style={styles.container}
    >
      <View style={styles.hero}>
        <View style={styles.brandBadge}>
          <Text style={styles.brandBadgeText}>SC</Text>
        </View>
        <Text style={styles.title}>Bienvenue sur {appName}</Text>
        <Text style={styles.subtitle}>
          Connectez-vous pour accéder à vos réservations, votre profil et les prochains services.
        </Text>
      </View>

      <View style={styles.card}>
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Adresse e-mail</Text>
          <TextInput
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
            onChangeText={setEmail}
            placeholder="Adresse e-mail"
            placeholderTextColor={colors.slate[400]}
            style={styles.input}
            value={email}
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Mot de passe</Text>
          <TextInput
            autoCapitalize="none"
            autoCorrect={false}
            onChangeText={setPassword}
            placeholder="Mot de passe"
            placeholderTextColor={colors.slate[400]}
            secureTextEntry
            style={styles.input}
            value={password}
          />
        </View>

        {errorMessage ? <Text style={styles.errorMessage}>{errorMessage}</Text> : null}

        <Pressable
          accessibilityRole="button"
          disabled={isSubmitting}
          onPress={() => {
            void handleSubmit();
          }}
          style={({ pressed }) => [
            styles.submitButton,
            isSubmitting ? styles.submitButtonDisabled : null,
            pressed && !isSubmitting ? styles.submitButtonPressed : null,
          ]}
        >
          <Text style={styles.submitButtonLabel}>
            {isSubmitting ? 'Connexion en cours...' : 'Se connecter'}
          </Text>
        </Pressable>

        <Text style={styles.helpText}>
          Compte de démonstration: `jeanne.diallo@smartcanteen.test` / `ChangeMe123!`
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    paddingHorizontal: spacing[5],
    paddingVertical: spacing[8],
    gap: spacing[6],
  },
  hero: {
    gap: spacing[3],
  },
  brandBadge: {
    width: 56,
    height: 56,
    borderRadius: radii.pill,
    backgroundColor: colors.brand[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandBadgeText: {
    ...typography.textStyles.title,
    color: colors.brand[700],
    fontSize: 18,
    lineHeight: 22,
  },
  title: {
    ...typography.textStyles.title,
    fontSize: 30,
    lineHeight: 36,
    color: colors.text,
  },
  subtitle: {
    ...typography.textStyles.body,
    color: colors.mutedText,
  },
  card: {
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing[5],
    gap: spacing[4],
    ...shadows.md,
  },
  fieldGroup: {
    gap: spacing[2],
  },
  label: {
    ...typography.textStyles.label,
    color: colors.text,
  },
  input: {
    ...typography.textStyles.body,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.slate[50],
    color: colors.text,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
  },
  errorMessage: {
    ...typography.textStyles.body,
    color: colors.red[500],
  },
  submitButton: {
    borderRadius: radii.lg,
    backgroundColor: colors.brand[700],
    paddingVertical: spacing[4],
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonPressed: {
    backgroundColor: colors.brand[800],
  },
  submitButtonLabel: {
    ...typography.textStyles.body,
    fontFamily: typography.fontFamilies.semibold,
    color: colors.surface,
  },
  helpText: {
    ...typography.textStyles.label,
    color: colors.mutedText,
  },
});
