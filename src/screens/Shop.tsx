import React, { useEffect, useState } from 'react';
import { View, Text, Button, ScrollView } from 'react-native';
import Purchases from 'react-native-purchases';
import { useUser } from '../context/UserContext';

export default function Shop() {
  const { isPremium, profile } = useUser();
  const [offerings, setOfferings] = useState<any>(null);

  useEffect(() => {
    const fetchOfferings = async () => {
      try {
        const offeringsData = await Purchases.getOfferings();
        setOfferings(offeringsData.current);
      } catch (e) {
        console.log(e);
      }
    };
    fetchOfferings();
  }, []);

  const purchasePremium = async () => {
    if (!offerings?.availablePackages?.length) return;
    const pkg = offerings.availablePackages[0];
    try {
      await Purchases.purchasePackage(pkg);
      alert('Welcome to premium!');
    } catch (e: any) {
      if (!e.userCancelled) alert('Purchase failed');
    }
  };

  return (
    <ScrollView className="flex-1 bg-zinc-950 p-6">
      <Text className="text-yellow-400 text-3xl font-bold mb-6">Shop</Text>

      <View className="bg-zinc-800 p-6 rounded-xl mb-8">
        <Text className="text-white text-xl mb-4">Premium Subscription</Text>
        {isPremium ? (
          <Text className="text-green-400 text-lg">You're Premium! ✓ Double XP + Exclusives</Text>
        ) : (
          <>
            <Text className="text-white/80 mb-4">
              Unlock double XP, exclusive cosmetics, bonus quests & more.
            </Text>
            <Button title="Get Premium" onPress={purchasePremium} />
          </>
        )}
      </View>

      <Text className="text-white text-xl mb-4">Cosmetics (coming soon)</Text>
      <Text className="text-white/60">
        {profile?.coins || 0} coins available
      </Text>
      {/* Placeholder items */}
      <View className="bg-zinc-800 p-4 rounded-lg mt-4 opacity-60">
        <Text className="text-white">Epic Cape - 500 coins</Text>
      </View>
    </ScrollView>
  );
}