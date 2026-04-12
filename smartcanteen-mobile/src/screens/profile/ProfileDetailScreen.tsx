import { PlaceholderScreen } from '../PlaceholderScreen';

type ProfileDetailScreenProps = {
  title: string;
  description: string;
};

export function ProfileDetailScreen({ title, description }: ProfileDetailScreenProps) {
  return <PlaceholderScreen title={title} description={description} />;
}
