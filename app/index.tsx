import '@/global.css';
import React from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity, Image } from 'react-native';

import { useRouter } from 'expo-router';

import { useMovies } from '@/hooks/useFilmler';
import { Movie } from '@/types';
// Header bileşenini import et
import Header from '@/components/Header';

export default function MovieListScreen() {
  const router = useRouter();
  const { data: filmler, isLoading, isError, error } = useMovies();

  // Filmler yüklenirken loading göster
  if (isLoading) {
    return <ActivityIndicator size="large" className="mt-10" />;
  }
  // Hata oluştuğunda hata mesajını göster
  if (isError) {
    return <Text>Hata: {error?.message || 'Bilinmeyen hata'}</Text>;
  }

  // Card renderında film bilgilerini görüntüler
  const renderMovie = ({ item }: { item: Movie }) => (
    <View className="mx-2 mb-6 overflow-hidden rounded-lg shadow-2xl">
      {/* Resim - Tam boyutlu gösterim */}
      {item.image ? (
        <Image
          source={{ uri: item.image }}
          className="h-screen w-full bg-black"
          resizeMode="cover"
        />
      ) : (
        <View className="h-screen w-full items-center justify-center bg-black">
          <Text className="text-5xl">🎬</Text>
        </View>
      )}

      {/* Overlay - Başlık ve buton */}
      <View className="absolute inset-0 justify-end bg-gradient-to-t from-black via-transparent to-transparent p-4">
        <Text className="mb-4 text-xl font-bold text-white" numberOfLines={2}>
          {item.title}
        </Text>

        {/* Detay butonları */}
        <TouchableOpacity
          className="items-center rounded-md bg-white py-2"
          onPress={() => router.push(`/detail/${item.id}`)}>
          <Text className="font-bold text-black">Detayı Gör</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-black">
      {/* Header bileşeni - Üst navigasyon */}
      <Header title="NETIFY" />

      {/* Film listesi - Tam ekran posterlerle */}
      <FlatList
        data={filmler}
        renderItem={renderMovie}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 0, paddingBottom: 24 }}
        scrollIndicatorInsets={{ right: 1 }}
      />
    </View>
  );
}
