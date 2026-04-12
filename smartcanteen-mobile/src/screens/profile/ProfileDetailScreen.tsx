import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';

import { EmptyState, ErrorState, LoadingState } from '../../components';
import { useAppContext } from '../../context';
import type { ProfileScreenKey } from '../../types';
import { spacing } from '../../theme';
import { MainScreenLayout } from '../components/MainScreenLayout';
import { ProfileDetailContent } from './ProfileDetailContent';

type ProfileDetailScreenProps = {
  screenKey: ProfileScreenKey;
};

export function ProfileDetailScreen({ screenKey }: ProfileDetailScreenProps) {
  const { loadProfileScreenData, profileScreenStates } = useAppContext();
  const screenState = profileScreenStates[screenKey];

  useEffect(() => {
    if (screenState.status === 'idle') {
      void loadProfileScreenData(screenKey);
    }
  }, [loadProfileScreenData, screenKey, screenState.status]);

  return (
    <MainScreenLayout>
      <View style={styles.content}>
        {screenState.status === 'loading' ? (
          <LoadingState
            title="Chargement de la rubrique"
            message="Nous préparons ce détail de profil à partir du scénario local."
          />
        ) : null}

        {screenState.status === 'error' ? (
          <ErrorState
            title="Impossible de charger cette rubrique"
            message={screenState.error ?? 'Le détail demandé est indisponible.'}
            label="Réessayer"
            onPress={() => {
              void loadProfileScreenData(screenKey);
            }}
          />
        ) : null}

        {screenState.status === 'empty' ? (
          <EmptyState
            title="Aucun réglage disponible"
            message="Le scénario courant ne fournit aucun contenu pour cette rubrique."
            label="Réessayer"
            onPress={() => {
              void loadProfileScreenData(screenKey);
            }}
          />
        ) : null}

        {screenState.status === 'success' && screenState.data ? (
          <ProfileDetailContent screenData={screenState.data} />
        ) : null}
      </View>
    </MainScreenLayout>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: spacing[4],
  },
});
