import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

// Header props arayüzü
interface HeaderProps {
  title?: string;
}

// Üst navigasyon header bileşeni
export default function Header({ title = 'NETIFY' }: HeaderProps) {
  return (
    <View className="flex-row items-center justify-between bg-black px-4 py-4 shadow-lg">
      {/* Sol taraf - Yeni Film Ekle butonu */}
      <Link href="/yeni" asChild>
        <TouchableOpacity className="rounded-lg bg-red-600 px-4 py-2">
          <Text className="font-bold text-white">➕ Yeni</Text>
        </TouchableOpacity>
      </Link>

      {/* Orta - Uygulama başlığı */}
      <Text className="text-2xl font-black text-red-600">{title}</Text>

      {/* Sağ taraf - Hesap butonu (tasarım amaçlı) */}
      <TouchableOpacity className="flex-row items-center gap-2 rounded-lg border-2 border-red-600 px-4 py-2">
        <Text className="text-lg">👤</Text>
        <Text className="font-semibold text-white">Hesap</Text>
      </TouchableOpacity>
    </View>
  );
}
