import { View, Text } from 'react-native';
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NotFoundScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center gap-4 px-6">
        <Text className="text-3xl font-bold text-gray-900">404</Text>
        <Text className="text-gray-500">Page not found</Text>
        <Link href="/" className="text-blue-600 text-base">Go Home</Link>
      </View>
    </SafeAreaView>
  );
}
