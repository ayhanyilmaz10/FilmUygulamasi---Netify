import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { Movie } from '../types';

type MovieCardProps = {
  item: Movie;
};

// Film kartı bileşeni - resim, başlık ve açıklama gösterir
export const MovieCard = ({ item }: MovieCardProps) => {
  return (
    <TouchableOpacity className="m-4 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-md">
      {/* Resim varsa göster, yoksa placeholder göster */}
      {item.image && item.image.startsWith('http') ? (
        <Image source={{ uri: item.image }} className="h-48 w-full" resizeMode="cover" />
      ) : (
        <View className="h-48 w-full items-center justify-center bg-gray-200">
          <Text className="text-gray-500">No Image Available</Text>
        </View>
      )}

      <View>
        <Text className="mb-1 text-xl font-bold text-gray-900">{item.title}</Text>
        {/* Açıklamayı 3 satırla sınırla ve sonu "..." ile bitir */}
        <Text className="text-base text-gray-600" numberOfLines={3} ellipsizeMode="tail">
          {item.description}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default MovieCard;
