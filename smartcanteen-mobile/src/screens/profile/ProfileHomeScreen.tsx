import { Alert, StyleSheet, Text, View } from 'react-native';

import { AvatarBadge, EmptyState, ErrorState, LoadingState } from '../../components';
import { useAppContext } from '../../context';
import { profileMenuSections } from '../../data';
import { useProfileNavigation } from '../../hooks';
import { colors, radii, shadows, spacing, typography } from '../../theme';
import { MainScreenLayout } from '../components/MainScreenLayout';
import { ProfileMenuRow, ProfilePill } from './components';

export function ProfileHomeScreen() {
  const { loadProfile, profileState } = useAppContext();
  const { openProfileRoute } = useProfileNavigation();

  function handleLogoutPress() {
    Alert.alert('Se déconnecter ?', 'Cette maquette ne ferme pas vraiment la session.', [
      { text: 'Annuler', style: 'cancel' },
      { text: 'Compris', style: 'default' },
    ]);
  }

  return (
    <MainScreenLayout>
      <View style={styles.content}>
        {profileState.status === 'loading' ? (
          <LoadingState
            title="Chargement de votre profil"
            message="Nous préparons votre avatar, vos indicateurs et vos préférences."
          />
        ) : null}

        {profileState.status === 'error' ? (
          <ErrorState
            title="Impossible de charger le profil"
            message={profileState.error ?? 'Le profil local est indisponible.'}
            label="Réessayer"
            onPress={() => {
              void loadProfile();
            }}
          />
        ) : null}

        {profileState.status === 'empty' ? (
          <EmptyState
            title="Aucun profil disponible"
            message="Le scénario courant ne fournit pas encore d informations de profil."
            label="Réessayer"
            onPress={() => {
              void loadProfile();
            }}
          />
        ) : null}

        {profileState.status === 'success' && profileState.data ? (
          <>
            <View style={styles.headerCard}>
              <AvatarBadge label={profileState.data.initials} size={88} />
              <View style={styles.headerCopy}>
                <Text style={styles.name}>{profileState.data.fullName}</Text>
                <Text style={styles.subtitle}>{profileState.data.subtitle}</Text>
                <View style={styles.metaRow}>
                  <ProfilePill label={profileState.data.memberSinceLabel} tone="slate" />
                  <ProfilePill label={profileState.data.walletBalanceLabel} tone="brand" />
                </View>
              </View>
            </View>

            <View style={styles.statsRow}>
              {profileState.data.stats.map((stat, index) => (
                <View
                  key={stat.id}
                  style={[
                    styles.statCard,
                    index === 1 ? styles.statCardAccent : null,
                  ]}
                >
                  <Text style={[styles.statValue, index === 1 ? styles.statValueAccent : null]}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>

            {profileMenuSections.map((section) => (
              <View key={section.id} style={styles.menuSection}>
                {section.items.map((item) => (
                  <ProfileMenuRow
                    key={item.label}
                    badge={'badge' in item ? item.badge : undefined}
                    description={item.description}
                    glyph={item.glyph}
                    tone={item.tone}
                    label={item.label}
                    onPress={() => openProfileRoute(item.route)}
                  />
                ))}
              </View>
            ))}

            <View style={styles.menuSection}>
              <ProfileMenuRow
                destructive
                glyph="×"
                label="Se déconnecter"
                onPress={handleLogoutPress}
              />
            </View>
          </>
        ) : null}
      </View>
    </MainScreenLayout>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: spacing[4],
  },
  headerCard: {
    borderRadius: radii.xl,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing[5],
    paddingVertical: spacing[6],
    alignItems: 'center',
    gap: spacing[4],
    ...shadows.sm,
  },
  headerCopy: {
    alignItems: 'center',
    gap: spacing[2],
  },
  name: {
    ...typography.textStyles.title,
    fontSize: 26,
    lineHeight: 32,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.textStyles.body,
    color: colors.mutedText,
    textAlign: 'center',
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing[2],
    marginTop: spacing[1],
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing[2],
  },
  statCard: {
    flex: 1,
    borderRadius: radii.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing[4],
    gap: spacing[1],
    ...shadows.sm,
  },
  statCardAccent: {
    backgroundColor: colors.brand[50],
    borderColor: colors.brand[100],
  },
  statValue: {
    ...typography.textStyles.title,
    fontSize: 24,
    lineHeight: 28,
  },
  statValueAccent: {
    color: colors.brand[700],
  },
  statLabel: {
    ...typography.textStyles.label,
    color: colors.mutedText,
  },
  menuSection: {
    gap: spacing[2],
  },
});
