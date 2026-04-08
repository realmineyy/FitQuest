import React, { useState } from 'react';
import { View, Text, Button, ScrollView } from 'react-native';
import { useUser } from '../context/UserContext';

const activities = [
  { type: 'Run', value: 30, xp: 120, coins: 15 },
  { type: 'Lift', value: 45, xp: 180, coins: 25 },
  { type: 'Yoga', value: 20, xp: 80, coins: 10 },
  { type: 'Walk extra', value: 5000, xp: 100, coins: 5 },
];

export default function Workouts() {
  const { addXP } = useUser();

  const logActivity = async (xp: number, coins: number) => {
    // In real app → also save to activities table
    await addXP(xp, coins);
    alert('Great job! XP & coins added.');
  };

  return (
    <ScrollView className="flex-1 bg-zinc-950 p-4">
      <Text className="text-white text-2xl font-bold mb-6">Train Your Hero</Text>

      {activities.map((act, i) => (
        <View key={i} className="bg-zinc-800 p-4 rounded-xl mb-4">
          <Text className="text-white text-xl">{act.type}</Text>
          <Text className="text-white/70">{act.value} min / {act.xp} XP + {act.coins} coins</Text>
          <Button title="Log Session" onPress={() => logActivity(act.xp, act.coins)} />
        </View>
      ))}

      <Text className="text-white/50 mt-6 text-center">
        (Premium doubles XP gains!)
      </Text>
    </ScrollView>
  );
}