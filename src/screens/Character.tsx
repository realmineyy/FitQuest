import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useUser } from '../context/UserContext';

export default function Character() {
  const { profile } = useUser();

  if (!profile) return <Text className="text-white p-6">Loading hero...</Text>;

  return (
    <ScrollView className="flex-1 bg-zinc-950 p-6">
      <Text className="text-yellow-400 text-3xl font-bold mb-6 text-center">{profile.character_name}</Text>

      <View className="items-center mb-10">
        {/* Placeholder hero image - replace with your asset */}
        <View className="w-48 h-48 bg-zinc-700 rounded-full mb-4" />
        <Text className="text-white text-xl">Level {profile.level}</Text>
      </View>

      <View className="bg-zinc-800 p-6 rounded-xl">
        <StatRow label="Strength" value={profile.strength} />
        <StatRow label="Agility" value={profile.agility} />
        <StatRow label="Endurance" value={profile.endurance} />
        <StatRow label="Coins" value={profile.coins} color="text-yellow-400" />
      </View>

      <Text className="text-white/60 mt-8 text-center">
        Cosmetics coming soon in the Shop!
      </Text>
    </ScrollView>
  );
}

const StatRow = ({ label, value, color = 'text-white' }: any) => (
  <View className="flex-row justify-between py-3 border-b border-zinc-700">
    <Text className="text-white/80">{label}</Text>
    <Text className={`text-xl font-bold ${color}`}>{value}</Text>
  </View>
);