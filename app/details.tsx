import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link } from 'expo-router';

export default function DetailsScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1 items-center justify-center gap-4 px-6">
        <Text className="text-3xl font-bold text-gray-900">Details</Text>
        <Link href="/" className="text-blue-600 text-base">
          ← Back to Home
        </Link>
      </View>
    </SafeAreaView>
  );
}
