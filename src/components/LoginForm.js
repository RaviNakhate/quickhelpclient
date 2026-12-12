import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Field, Button } from './ui';
import { loginHelper } from '../services/api';
import { useApp } from '../context/AppContext';

export default function LoginForm({ onBack, onForgot }) {
  const { signIn } = useApp();
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!mobile.trim() || !password) return Alert.alert('Enter mobile number and password');
    setLoading(true);
    try {
      const r = await loginHelper(mobile.trim(), password);
      await signIn(r.token, r.helper);
    } catch (e) {
      Alert.alert('Login failed', e.message);
      setLoading(false);
    }
  };

  return (
    <View>
      <Text style={{ fontSize: 22, fontWeight: '700', color: '#111827' }}>Login as Helper</Text>
      <Field label="Mobile Number" value={mobile} onChangeText={setMobile} keyboardType="phone-pad" maxLength={13} />
      <Field label="Password" value={password} onChangeText={setPassword} secureTextEntry />
      <TouchableOpacity onPress={onForgot} style={{ alignSelf: 'flex-end', marginTop: 10 }}>
        <Text style={{ color: '#4F46E5', fontWeight: '600' }}>Forgot password?</Text>
      </TouchableOpacity>
      <Button title="Login" onPress={submit} loading={loading} />
      <Button title="Back" variant="outline" onPress={onBack} />
    </View>
  );
}
