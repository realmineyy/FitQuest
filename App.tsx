import './global.css';
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Purchases from 'react-native-purchases';
import Constants from 'expo-constants';
import { supabase } from './src/supabaseClient';
import Dashboard from './src/screens/Dashboard';
import Workouts from './src/screens/Workouts';
import Character from './src/screens/Character';
import Shop from './src/screens/Shop';
import AuthScreen from './src/screens/AuthScreen';
import { UserProvider } from './src/context/UserContext';


// Define param list for better type safety (optional but fixes many errors)
type RootTabParamList = {
  Quest: undefined;
  Train: undefined;
  Hero: undefined;
  Shop: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function App() {
  const [session, setSession] = useState<any>(null); // Can be refined later to Session | null

  useEffect(() => {
    // RevenueCat init
    const initializePurchases = async () => {
      try {
        const apiKey = Constants.expoConfig?.extra?.revenuecatIosPublicKey;
        if (apiKey) {
          await Purchases.configure({ apiKey });
        } else {
          console.warn('Missing RevenueCat key');
        }
      } catch (err) {
        console.error('Purchases init error:', err);
      }
    };
    initializePurchases();

    // Supabase auth
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  if (!session) {
    return <AuthScreen />;
  }

  return (
    <UserProvider>
      <NavigationContainer>
        <Tab.Navigator screenOptions={{ headerShown: false }}>
          <Tab.Screen name="Quest" component={Dashboard} />
          <Tab.Screen name="Train" component={Workouts} />
          <Tab.Screen name="Hero" component={Character} />
          <Tab.Screen name="Shop" component={Shop} />
        </Tab.Navigator>
      </NavigationContainer>
    </UserProvider>
  );
}