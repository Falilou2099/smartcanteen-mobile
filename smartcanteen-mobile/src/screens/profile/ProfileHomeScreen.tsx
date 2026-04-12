import { Pressable, StyleSheet, Text, View } from 'react-native';

import { ScreenContainer } from '../../components';
import { profileMenuItems } from '../../data';
import { useProfileNavigation } from '../../hooks';
import { colors, radii, spacing, typography } from '../../theme';

export function ProfileHomeScreen() {
  const { openProfileRoute } = useProfileNavigation();

  return (
    <ScreenContainer
      title="Votre profil"
      description="Le profil utilisateur et les réglages détaillés arrivent ici."
    >
      <View style={styles.menu}>
        {profileMenuItems.map((item) => (
          <Pressable
            key={item.label}
            accessibilityRole="button"
            onPress={() => openProfileRoute(item.route)}
            style={styles.menuItem}
          >
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Text style={styles.menuDescription}>{item.description}</Text>
          </Pressable>
        ))}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  menu: {
    marginTop: spacing[6],
    gap: spacing[3],
  },
  menuItem: {
    borderRadius: radii.lg,
    backgroundColor: colors.surfaceMuted,
    padding: spacing[4],
    borderWidth: 1,
    borderColor: colors.border,
  },
  menuLabel: {
    ...typography.textStyles.subtitle,
    color: colors.text,
    marginBottom: spacing[1],
  },
  menuDescription: {
    ...typography.textStyles.body,
    color: colors.mutedText,
  },
});
