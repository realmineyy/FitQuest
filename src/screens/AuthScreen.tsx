import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { supabase } from '../supabaseClient';

export default function AuthScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Track focus state synchronously via regular state
  const [isEmailFocused, setIsEmailFocused] = useState(false);
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);

  // Animated values for smooth label movement
  const emailLabelAnim = useRef(new Animated.Value(email ? 1 : 0)).current;
  const passwordLabelAnim = useRef(new Animated.Value(password ? 1 : 0)).current;

  useEffect(() => {
    // Animate label up if field has value (even without focus)
    if (email) {
      Animated.timing(emailLabelAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: false,
      }).start();
    } else if (!isEmailFocused) {
      Animated.timing(emailLabelAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    }
  }, [email, isEmailFocused]);

  useEffect(() => {
    if (password) {
      Animated.timing(passwordLabelAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: false,
      }).start();
    } else if (!isPasswordFocused) {
      Animated.timing(passwordLabelAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    }
  }, [password, isPasswordFocused]);

  const signIn = async () => {
    if (!email || !password) return setErrorMsg('Fill in all fields');
    setLoading(true);
    setErrorMsg(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setErrorMsg(error.message);
    setLoading(false);
  };

  const signUp = async () => {
    if (!email || !password) return setErrorMsg('Fill in all fields');
    setLoading(true);
    setErrorMsg(null);
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) setErrorMsg(error.message);
    else setErrorMsg('Check email to confirm!');
    setLoading(false);
  };

  const continueAsGuest = async () => {
    setLoading(true);
    setErrorMsg(null);
    const { error } = await supabase.auth.signInAnonymously();
    if (error) setErrorMsg(error.message || 'Guest failed – check Supabase anon enabled');
    setLoading(false);
  };

    return (
    <View className="flex-1 bg-red-500 items-center justify-center">
        <Text className="text-white text-4xl font-bold">TEST - SHOULD BE RED BG + BIG WHITE TEXT</Text>
    </View>
    );
}