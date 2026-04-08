import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import Purchases from 'react-native-purchases';

type UserContextType = {
  profile: any | null;
  isPremium: boolean;
  refreshProfile: () => Promise<void>;
  addXP: (xp: number, coins?: number) => Promise<void>;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<any>(null);
  const [isPremium, setIsPremium] = useState(false);

  const loadProfile = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single();
    setProfile(data);
  };

  const checkPremium = async () => {
    try {
      const purchaserInfo = await Purchases.getCustomerInfo();
      setIsPremium(!!purchaserInfo.entitlements.active['premium']);
    } catch (e) {
      console.log('RevenueCat error', e);
    }
  };

  const addXP = async (xpAmount: number, coinsAmount = 0) => {
    if (!profile) return;

    const multiplier = isPremium ? 2 : 1;
    const finalXP = xpAmount * multiplier;

    const newXP = profile.xp + finalXP;
    const newCoins = profile.coins + coinsAmount;
    const newLevel = Math.floor(newXP / 1000) + 1; // simple: 1000 xp per level

    await supabase
      .from('profiles')
      .update({
        xp: newXP,
        level: newLevel,
        coins: newCoins,
        strength: profile.strength + Math.floor(finalXP / 200),
        agility: profile.agility + Math.floor(finalXP / 300),
        endurance: profile.endurance + Math.floor(finalXP / 250),
      })
      .eq('id', profile.id);

    await loadProfile(); // refresh
  };

  useEffect(() => {
    loadProfile();
    checkPremium();

    const authSub = supabase.auth.onAuthStateChange(() => loadProfile());
    return () => authSub.data.subscription.unsubscribe();
  }, []);

  return (
    <UserContext.Provider value={{ profile, isPremium, refreshProfile: loadProfile, addXP }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used inside UserProvider');
  return ctx;
};