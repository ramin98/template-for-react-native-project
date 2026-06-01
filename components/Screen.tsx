import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Props {
  children: React.ReactNode;
  scroll?: boolean;
}

export function Screen({ children, scroll = false }: Props) {
  return (
    <SafeAreaView className="flex-1 bg-white">
      {scroll ? (
        <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
          {children}
        </ScrollView>
      ) : (
        <View className="flex-1 p-4">{children}</View>
      )}
    </SafeAreaView>
  );
}
