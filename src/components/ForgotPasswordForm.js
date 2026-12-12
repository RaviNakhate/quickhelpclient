import React, { useState } from 'react';
import { View, Text, Alert } from 'react-native';
import { Field, Button } from './ui';
import { forgotPassword, resetPassword } from '../services/api';

export default function ForgotPasswordForm({ onBack }) {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [password, setPassword] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const send = async () => {
    if (!email.trim()) return Alert.alert('Enter your registered email');
    setLoading(true);
    try {
      await forgotPassword(email.trim());
      setSent(true);
      Alert.alert('OTP sent', 'If this email is registered, a 6-digit code has been sent.');
    } catch (e) {
      Alert.alert('Error', e.message);
    } finally {
      setLoading(false);
    }
  };

  const reset = async () => {
    if (otp.length !== 6 || password.length < 6) return Alert.alert('Enter the 6-digit OTP and a password of at least 6 characters');
    setLoading(true);
    try {
      await resetPassword(email.trim(), otp, password);
      Alert.alert('Password updated', 'Please login with your new password.');
      onBack();
    } catch (e) {
      Alert.alert('Reset failed', e.message);
      setLoading(false);
    }
  };

  return (
    <View>
      <Text style={{ fontSize: 22, fontWeight: '700', color: '#111827' }}>Forgot Password</Text>
      <Field label="Registered Email" value={email} onChangeText={setEmail} keyboardType="email-address" editable={!sent} />
      {!sent ? (
        <Button title="Send OTP" onPress={send} loading={loading} />
      ) : (
        <>
          <Field label="Email OTP" value={otp} onChangeText={setOtp} keyboardType="number-pad" maxLength={6} />
          <Field label="New Password" value={password} onChangeText={setPassword} secureTextEntry />
          <Button title="Reset Password" onPress={reset} loading={loading} />
          <Button title="Resend OTP" variant="outline" onPress={send} loading={loading} />
        </>
      )}
      <Button title="Back to Login" variant="outline" onPress={onBack} />
    </View>
  );
}
