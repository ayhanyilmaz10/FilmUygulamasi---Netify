import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { useLocalSearchParams, useRouter, Link } from 'expo-router';
import { useMovieDetail, useDeleteMovie } from '../../hooks/useFilmler';

export default function MovieDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { data: movie, isLoading, isError } = useMovieDetail(id!);
  const { mutate: deleteMovie, isPending: isDeleting } = useDeleteMovie();

  if (isLoading) {
    return <ActivityIndicator size="large" className="mt-10" />;
  }
  if (isError || !movie) {
    return <Text>Could not load movie.</Text>;
  }

  // Silme onay dialogunu göster
  const handleDelete = () => {
    Alert.alert('Delete Movie', `Are you sure you want to delete "${movie.title}"?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          deleteMovie(movie.id, {
            onSuccess: () => {
              Alert.alert('Success', 'Movie deleted.');
              router.back();
            },
            onError: (e: Error) => Alert.alert('Error', (e as Error).message),
          });
        },
      },
    ]);
  };
  return (
    <ScrollView className="flex-1 bg-black">
      {movie.image ? (
        <Image source={{ uri: movie.image }} className="h-96 w-full" resizeMode="cover" />
      ) : (
        <View className="h-96 w-full items-center justify-center bg-gray-900">
          <Text className="text-6xl">🎬</Text>
        </View>
      )}

      <View className="bg-gradient-to-b from-black via-black to-black p-6">
        <Text className="mb-4 text-3xl font-black text-white">{movie.title}</Text>

        <View className="mb-6 rounded-lg border-l-4 border-red-600 bg-gray-900 p-4">
          <Text className="text-sm text-gray-300">{movie.description}</Text>
        </View>

        <View className="flex-row gap-3">
          <Link href={`/edit/${movie.id}`} asChild>
            <TouchableOpacity className="flex-1 rounded-lg bg-white py-3">
              <Text className="text-center font-bold text-black">✏️ Düzenle</Text>
            </TouchableOpacity>
          </Link>

          <TouchableOpacity
            className="flex-1 rounded-lg bg-red-600 py-3"
            onPress={handleDelete}
            disabled={isDeleting}>
            {isDeleting ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-center font-bold text-white">🗑️ Sil</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}
