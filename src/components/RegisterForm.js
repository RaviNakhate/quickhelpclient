import React, { useState } from 'react';
import { View, Text, Alert } from 'react-native';
import { Field, Button, CategoryPicker } from './ui';
import { sendRegisterOtp, registerHelper } from '../services/api';
import { useApp } from '../context/AppContext';
import StateCityPicker from './StateCityPicker';

export default function RegisterForm({ onBack }) {
  const { signIn, location } = useApp();
  const [f, setF] = useState({
    name: '', category_id: null, mobile_number: '', email: '', password: '',
    state: location?.state || '', city: location?.city || '', address: '', rate_info: '',
  });
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const set = (k) => (v) => setF((p) => ({ ...p, [k]: v }));

  const validate = () => {
    if (!f.name.trim() || !f.category_id || !f.mobile_number.trim() || !f.email.trim() || !f.state.trim() || !f.city.trim()) {
      Alert.alert('Missing info', 'Name, category, mobile, email, state and city are required.');
      return false;
    }
    if (f.password.length < 6) { Alert.alert('Password too short', 'Use at least 6 characters.'); return false; }
    return true;
  };

  const sendOtp = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      await sendRegisterOtp(f.email.trim());
      setOtpSent(true);
      Alert.alert('OTP sent', `A 6-digit code was sent to ${f.email.trim()}.`);
    } catch (e) {
      Alert.alert('Could not send OTP', e.message);
    } finally {
      setLoading(false);
    }
  };

  const register = async () => {
    if (otp.length !== 6) return Alert.alert('Enter the 6-digit OTP');
    setLoading(true);
    try {
      const r = await registerHelper({
        ...f, name: f.name.trim(), email: f.email.trim(), mobile_number: f.mobile_number.trim(),
        address: f.address.trim() || null, rate_info: f.rate_info.trim() || null, otp,
      });
      await signIn(r.token, r.helper);
    } catch (e) {
      Alert.alert('Registration failed', e.message);
      setLoading(false);
    }
  };

  return (
    <View>
      <Text style={{ fontSize: 22, fontWeight: '700', color: '#111827' }}>Register as Helper</Text>
      <Field label="Name *" value={f.name} onChangeText={set('name')} autoCapitalize="words" editable={!otpSent} />
      <CategoryPicker value={f.category_id} onChange={(v) => !otpSent && set('category_id')(v)} />
      <Field label="Mobile Number * (used to login)" value={f.mobile_number} onChangeText={set('mobile_number')} keyboardType="phone-pad" maxLength={13} editable={!otpSent} />
      <Field label="Email * (OTP will be sent here)" value={f.email} onChangeText={set('email')} keyboardType="email-address" editable={!otpSent} />
      <Field label="Password *" value={f.password} onChangeText={set('password')} secureTextEntry editable={!otpSent} />
      <StateCityPicker state={f.state} city={f.city} disabled={otpSent} onChange={(v) => setF((p) => ({ ...p, ...v }))} />
      <Field label="Address / Area" value={f.address} onChangeText={set('address')} autoCapitalize="sentences" editable={!otpSent} />
      <Field label="Rate / Fare" value={f.rate_info} onChangeText={set('rate_info')} placeholder="e.g. Rs 300 visit" autoCapitalize="sentences" editable={!otpSent} />

      {!otpSent ? (
        <Button title="Send OTP to Email" onPress={sendOtp} loading={loading} />
      ) : (
        <>
          <Field label="Email OTP" value={otp} onChangeText={setOtp} keyboardType="number-pad" maxLength={6} placeholder="6-digit code" />
          <Button title="Verify & Register" onPress={register} loading={loading} />
          <Button title="Resend OTP" variant="outline" onPress={sendOtp} loading={loading} />
        </>
      )}
      <Button title="Back" variant="outline" onPress={onBack} />
    </View>
  );
}
