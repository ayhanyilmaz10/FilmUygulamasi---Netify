import React from 'react';
import { useState } from 'react';
import { useAddMovie } from '../hooks/useFilmler';
import { MovieData } from '../types';
import * as ImagePicker from 'expo-image-picker';

import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
  Image,
  Alert,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';

// Form input component
const FormInput = (props: any) => (
  <View className="mb-5">
    <Text className="mb-2 text-sm font-semibold text-gray-200">{props.label}</Text>
    <TextInput
      className="rounded-xl border-2 border-gray-600 bg-gray-800 p-4 text-base text-white placeholder-gray-400"
      placeholderTextColor="#9ca3af"
      {...props}
    />
  </View>
);

export default function NewMovieScreen() {
  const router = useRouter();
  const { mutate: createMovie, isPending } = useAddMovie();

  const [formData, setFormData] = useState<MovieData>({
    title: '',
    description: '',
    image: '',
    newImageUri: null,
  });

  // Form alanları güncelle
  const handleInput = (key: keyof MovieData, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  // Galerideki resim seç
  const handleImagePick = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [2, 3],
        quality: 0.5,
      });

      if (result.canceled) {
        Alert.alert('İptal', 'Resim seçimi iptal edildi');
        return;
      }

      if (!result.assets || result.assets.length === 0) {
        Alert.alert('Hata', 'Lütfen bir resim seçiniz');
        return;
      }

      const selectedImageUri = result.assets[0].uri;
      setFormData((prev) => ({ ...prev, newImageUri: selectedImageUri }));
    } catch (error) {
      Alert.alert('Hata', 'Resim seçme sırasında bir hata oluştu');
      console.error('Image picker error:', error);
    }
  };

  // Filmi oluştur ve veritabanına ekle
  const handleCreate = () => {
    createMovie(formData, {
      onSuccess: () => {
        Alert.alert('Success', 'Movie added.');
        router.back();
      },
      onError: (e) => Alert.alert('Error', (e as Error).message),
    });
  };

  return (
    <ScrollView className="flex-1 bg-black">
      <View className="p-6">
        <Text className="mb-2 text-sm font-semibold text-red-600">NETIFY</Text>
        <Text className="mb-6 text-3xl font-black text-white">Yeni Film Ekle</Text>

        <FormInput
          label="Film Başlığı *"
          value={formData.title}
          onChangeText={(text: string) => handleInput('title', text)}
          placeholder="Film adı..."
        />

        <FormInput
          label="Açıklama"
          value={formData.description}
          onChangeText={(text: string) => handleInput('description', text)}
          multiline
          numberOfLines={4}
          placeholder="Film hakkında açıklama..."
        />

        <TouchableOpacity
          className="mb-6 items-center rounded-lg border-2 border-white bg-black p-6"
          onPress={handleImagePick}>
          <Text className="mb-3 text-4xl">🖼️</Text>
          <Text className="text-center text-base font-bold text-white">Poster Yükle</Text>
          <Text className="mt-2 text-center text-xs text-gray-400">
            Galerinizden bir resim seçin
          </Text>
        </TouchableOpacity>

        {formData.newImageUri && (
          <View className="mb-6 items-center rounded-lg bg-gray-900 p-4">
            <Text className="mb-3 text-xs font-bold text-gray-300">YÜKLENEN POSTER</Text>
            <Image source={{ uri: formData.newImageUri }} className="h-56 w-40 rounded-lg" />
          </View>
        )}

        <TouchableOpacity
          className={`items-center rounded-lg py-4 ${isPending ? 'bg-gray-700' : 'bg-red-600'}`}
          onPress={handleCreate}
          disabled={isPending}>
          {isPending ? (
            <ActivityIndicator color="white" size="large" />
          ) : (
            <Text className="text-lg font-bold text-white">Filmi Ekle</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
