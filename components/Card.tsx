import { View, Text, TouchableOpacity } from 'react-native';

interface Props {
  title: string;
  description?: string;
  onPress?: () => void;
  children?: React.ReactNode;
}

export function Card({ title, description, onPress, children }: Props) {
  const Wrapper = onPress ? TouchableOpacity : View;

  return (
    <Wrapper className="bg-white rounded-2xl p-4 shadow-sm" activeOpacity={0.7} onPress={onPress}>
      <Text className="text-base font-semibold text-gray-900">{title}</Text>
      {description && <Text className="text-sm text-gray-500 mt-1">{description}</Text>}
      {children}
    </Wrapper>
  );
}
