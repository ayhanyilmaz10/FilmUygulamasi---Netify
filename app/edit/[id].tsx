import React, { useState, useEffect, JSX } from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  ScrollView,
  Alert,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMovieDetail, useUpdateMovie } from '../../hooks/useFilmler';
import { MovieData } from '@/types';
import * as ImagePicker from 'expo-image-picker';

// Form input component
const FormInput = (props: any) => (
  <View className="mb-5">
    <Text className="mb-2 text-xs font-bold text-gray-300">{props.label}</Text>
    <TextInput
      className="rounded-lg border border-gray-700 bg-gray-900 p-3 text-white"
      placeholderTextColor="#6B7280"
      {...props}
    />
  </View>
);

export default function EditMovieScreen(): JSX.Element {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const { data: movie, isLoading } = useMovieDetail(id!);
  const { mutate: updateMovie, isPending } = useUpdateMovie();

  const [formData, setFormData] = useState<MovieData | null>(null);

  // Film yüklendikten sonra form verilerini başlat
  useEffect(() => {
    if (movie) {
      setFormData({
        ...movie,
        newImageUri: null,
      });
    }
  }, [movie]);

  // Form alanları güncelle
  const handleInput = (key: keyof MovieData, value: string): void => {
    setFormData((prev: any) => (prev ? { ...prev, [key]: value } : null));
  };

  // Galerideki resim seç
  const handleImagePick = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [2, 3],
      quality: 0.5,
    });

    if (!result.canceled) {
      setFormData((prev: any) => (prev ? { ...prev, newImageUri: result.assets[0].uri } : null));
    }
  };

  // Filmi güncelle ve veritabanına kaydet
  const handleUpdate = (): void => {
    if (!formData) return;

    updateMovie(
      { id: id!, ...formData },
      {
        onSuccess: () => {
          Alert.alert('Success', 'Movie updated.');
          router.back();
        },
        onError: (e: Error) => Alert.alert('Error', (e as Error).message),
      }
    );
  };

  if (isLoading || !formData) {
    return <ActivityIndicator size="large" className="mt-10" />;
  }

  // Seçilen yeni resim veya mevcut resim göster
  const displayImage = formData.newImageUri || formData.image;
  return (
    <ScrollView className="flex-1 bg-black">
      <View className="p-6">
        <Text className="mb-2 text-sm font-semibold text-red-600">NETIFY</Text>
        <Text className="mb-6 text-3xl font-black text-white">Filmi Düzenle</Text>

        <FormInput
          label="Film Başlığı *"
          value={formData.title}
          onChangeText={(text: string) => handleInput('title', text)}
        />

        <FormInput
          label="Açıklama"
          value={formData.description}
          onChangeText={(text: string) => handleInput('description', text)}
          multiline
          numberOfLines={4}
        />

        <TouchableOpacity
          className="mb-6 items-center rounded-lg border-2 border-white bg-black p-6"
          onPress={handleImagePick}>
          <Text className="mb-3 text-4xl">🖼️</Text>
          <Text className="text-center text-base font-bold text-white">Poster Değiştir</Text>
        </TouchableOpacity>

        {displayImage && (
          <View className="mb-6 items-center rounded-lg bg-gray-900 p-4">
            <Text className="mb-3 text-xs font-bold text-gray-300">MEVCUT POSTER</Text>
            <Image source={{ uri: displayImage }} className="h-56 w-40 rounded-lg" />
          </View>
        )}

        <TouchableOpacity
          className="items-center rounded-lg bg-red-600 py-4"
          onPress={handleUpdate}
          disabled={isPending}>
          {isPending ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-lg font-bold text-white">Güncelle</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
