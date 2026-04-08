import React, { useEffect, useState } from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { supabase } from '../supabaseClient';
import { Pedometer } from 'expo-sensors';

export default function Dashboard() {
  const [profile, setProfile] = useState<any>(null);
  const [todaySteps, setTodaySteps] = useState(0);

  useEffect(() => {
    loadProfile();
    const sub = Pedometer.watchStepCount(result => setTodaySteps(result.steps));
    return () => sub.remove();
  }, []);

  const loadProfile = async () => {
    const { data } = await supabase.from('profiles').select('*').single();
    setProfile(data);
  };

  const xpToNext = (profile?.level || 1) * 1000;
  const progress = ((profile?.xp || 0) % 1000) / 10; // 0-100%

  return (
    <ScrollView className="flex-1 bg-zinc-950">
      {/* THE MAGIC WINDOW CARD */}
      <LinearGradient
        colors={['#1a1a2e', '#16213e', '#0f3460']}
        className="mx-4 mt-12 rounded-3xl p-6 border border-yellow-400/30 shadow-2xl"
      >
        <Text className="text-yellow-400 text-center text-xs tracking-widest">YOUR LEGEND</Text>
        
        <View className="w-40 h-40 rounded-full border-4 border-yellow-400 overflow-hidden">
        <Image 
            source={require('../../assets/images/hero-base.png')}  // ← fix here (or without /images/)
            className="w-full h-full"
            resizeMode="contain"  // add this to prevent stretching/cropping issues
        />
        </View>
        
        <View className="items-center">
          <Text className="text-white text-3xl font-bold mt-3">{profile?.character_name}</Text>
          <View className="bg-yellow-400 px-6 py-1 rounded-full mt-1">
            <Text className="text-black font-bold">LVL {profile?.level}</Text>
          </View>
        </View>

        {/* XP BAR */}
        <View className="mt-8">
          <View className="flex-row justify-between mb-1">
            <Text className="text-white/70">XP</Text>
            <Text className="text-white/70">{profile?.xp} / {xpToNext}</Text>
          </View>
          <View className="h-3 bg-zinc-800 rounded-full overflow-hidden">
            <View className="h-3 bg-yellow-400 rounded-full" style={{ width: `${progress}%` }} />
          </View>
        </View>

        {/* STATS */}
        <View className="flex-row justify-between mt-8">
          <Stat icon="💪" label="STR" value={profile?.strength} />
          <Stat icon="🏃" label="AGI" value={profile?.agility} />
          <Stat icon="🛡️" label="END" value={profile?.endurance} />
        </View>

        <Text className="text-center text-white/60 mt-6">Today's steps: {todaySteps} (+{Math.floor(todaySteps/20)} XP)</Text>
      </LinearGradient>

      {/* Rest of dashboard (quests, streak, etc) goes here */}
    </ScrollView>
  );
}

const Stat = ({ icon, label, value }: any) => (
  <View className="items-center">
    <Text className="text-4xl">{icon}</Text>
    <Text className="text-white text-xl font-bold">{value}</Text>
    <Text className="text-white/50 text-xs">{label}</Text>
  </View>
);