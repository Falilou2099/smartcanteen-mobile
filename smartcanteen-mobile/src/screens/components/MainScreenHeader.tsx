import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AvatarBadge, BellIcon } from '../../components';
import { colors, radii, spacing, typography } from '../../theme';

type MainScreenHeaderProps = {
  title: string;
  subtitle: string;
  avatarLabel?: string;
  showNotificationButton?: boolean;
  hasNotificationDot?: boolean;
};

export function MainScreenHeader({
  title,
  subtitle,
  avatarLabel = 'SC',
  showNotificationButton = false,
  hasNotificationDot = false,
}: MainScreenHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.lockup}>
          <View style={styles.brandMark}>
            <Text style={styles.brandMarkLabel}>SC</Text>
          </View>
          <Text style={styles.brandLabel}>
            Smart<Text style={styles.brandAccent}>Canteen</Text>
          </Text>
        </View>
        <View style={styles.actions}>
          {showNotificationButton ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => undefined}
              style={styles.notificationButton}
            >
              <BellIcon color={colors.slate[600]} />
              {hasNotificationDot ? <View style={styles.notificationDot} /> : null}
            </Pressable>
          ) : null}
          <AvatarBadge label={avatarLabel} size={34} />
        </View>
      </View>
      <View style={styles.copy}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[3],
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lockup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
  },
  brandMark: {
    width: 32,
    height: 32,
    borderRadius: radii.sm,
    backgroundColor: colors.brand[500],
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandMarkLabel: {
    ...typography.textStyles.label,
    color: colors.surface,
    fontFamily: typography.fontFamilies.heading,
  },
  brandLabel: {
    ...typography.textStyles.subtitle,
    color: colors.text,
    fontFamily: typography.fontFamilies.heading,
  },
  brandAccent: {
    color: colors.brand[600],
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
  },
  notificationButton: {
    width: 34,
    height: 34,
    borderRadius: radii.pill,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: 6,
    right: 7,
    width: 7,
    height: 7,
    borderRadius: radii.pill,
    backgroundColor: colors.red[400],
    borderWidth: 1.5,
    borderColor: colors.surface,
  },
  copy: {
    gap: spacing[1],
  },
  title: {
    ...typography.textStyles.title,
    fontSize: 24,
    lineHeight: 30,
  },
  subtitle: {
    ...typography.textStyles.body,
    color: colors.mutedText,
  },
});
