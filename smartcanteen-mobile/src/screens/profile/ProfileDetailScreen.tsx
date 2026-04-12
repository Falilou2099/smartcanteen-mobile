import { ScreenContainer } from '../../components';

type ProfileDetailScreenProps = {
  title: string;
  description: string;
};

export function ProfileDetailScreen({ title, description }: ProfileDetailScreenProps) {
  return <ScreenContainer title={title} description={description} />;
}
