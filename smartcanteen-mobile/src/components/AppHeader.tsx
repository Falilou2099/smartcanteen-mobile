import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radii, spacing, typography } from '../theme';
import { AvatarBadge } from './AvatarBadge';

type AppHeaderProps = {
  title?: string;
  subtitle?: string;
  avatarLabel?: string;
  notificationCount?: number;
  rightAccessory?: ReactNode;
  onAvatarPress?: () => void;
};

export function AppHeader({
  title,
  subtitle,
  avatarLabel = 'SC',
  notificationCount = 0,
  rightAccessory,
  onAvatarPress,
}: AppHeaderProps) {
  const avatar = <AvatarBadge label={avatarLabel} size={36} />;

  return (
    <View style={styles.container}>
      <View style={styles.brandRow}>
        <View style={styles.brandLockup}>
          <View style={styles.brandMark}>
            <Text style={styles.brandMarkLabel}>SC</Text>
          </View>
          <Text style={styles.brandText}>
            Smart<Text style={styles.brandTextAccent}>Canteen</Text>
          </Text>
        </View>
        <View style={styles.actions}>
          {rightAccessory}
          {onAvatarPress ? (
            <Pressable onPress={onAvatarPress} style={styles.avatarPressable}>
              {avatar}
            </Pressable>
          ) : (
            avatar
          )}
          {notificationCount > 0 ? <View style={styles.dot} /> : null}
        </View>
      </View>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing[2],
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandLockup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
  },
  brandMark: {
    width: 36,
    height: 36,
    borderRadius: radii.md,
    backgroundColor: colors.brand[600],
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandMarkLabel: {
    ...typography.textStyles.label,
    color: colors.surface,
    fontFamily: typography.fontFamilies.heading,
  },
  brandText: {
    ...typography.textStyles.subtitle,
    fontFamily: typography.fontFamilies.heading,
    color: colors.text,
  },
  brandTextAccent: {
    color: colors.brand[600],
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[2],
    position: 'relative',
  },
  avatarPressable: {
    borderRadius: radii.pill,
  },
  dot: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 10,
    height: 10,
    borderRadius: radii.pill,
    backgroundColor: colors.red[400],
    borderWidth: 2,
    borderColor: colors.surface,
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
