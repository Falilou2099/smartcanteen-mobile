import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { EmptyState, ErrorState, LoadingState, ScreenContainer } from '../../components';
import { useAppContext } from '../../context';
import type { ProfileScreenKey } from '../../types';
import { colors, spacing, typography } from '../../theme';

type ProfileDetailScreenProps = {
  screenKey: ProfileScreenKey;
};

export function ProfileDetailScreen({ screenKey }: ProfileDetailScreenProps) {
  const { loadProfileScreenData, profileScreenStates } = useAppContext();
  const screenState = profileScreenStates[screenKey];
  const screenData = screenState.data;

  useEffect(() => {
    if (screenState.status === 'idle') {
      void loadProfileScreenData(screenKey);
    }
  }, [loadProfileScreenData, screenKey, screenState.status]);

  return (
    <ScreenContainer
      title={screenData?.title ?? 'Profil'}
      description={screenData?.description ?? 'Contenu detaille indisponible.'}
    >
      <View style={styles.content}>
        {screenState.status === 'loading' ? (
          <LoadingState />
        ) : screenState.status === 'error' ? (
          <ErrorState
            message={screenState.error ?? 'Le contenu n a pas pu etre charge.'}
            label="Reessayer"
            onPress={() => {
              void loadProfileScreenData(screenKey);
            }}
          />
        ) : screenState.status === 'empty' ? (
          <EmptyState
            message="Cette rubrique est vide dans le scenario courant."
            label="Recharger"
            onPress={() => {
              void loadProfileScreenData(screenKey);
            }}
          />
        ) : (
          screenData?.sections.map((section) => (
            <View key={section.id} style={styles.section}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              {section.description ? <Text style={styles.sectionDescription}>{section.description}</Text> : null}
              {section.items.map((item) => (
                <View key={item.label} style={styles.row}>
                  <Text style={styles.label}>{item.label}</Text>
                  <Text style={styles.value}>{item.value}</Text>
                </View>
              ))}
            </View>
          ))
        )}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: {
    marginTop: spacing[6],
    gap: spacing[4],
  },
  section: {
    gap: spacing[2],
  },
  sectionTitle: {
    ...typography.textStyles.subtitle,
    color: colors.text,
  },
  sectionDescription: {
    ...typography.textStyles.body,
    color: colors.mutedText,
    fontSize: 13,
    lineHeight: 18,
  },
  row: {
    gap: spacing[1],
  },
  label: {
    ...typography.textStyles.label,
    color: colors.mutedText,
  },
  value: {
    ...typography.textStyles.body,
    color: colors.text,
  },
});
