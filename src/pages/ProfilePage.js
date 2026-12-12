import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator, Image, StyleSheet } from 'react-native';
import { Button } from '../components/ui';
import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';
import ForgotPasswordForm from '../components/ForgotPasswordForm';
import ProfileEditor from '../components/ProfileEditor';
import { useApp } from '../context/AppContext';
import AppLogo from '../components/AppLogo';

export default function ProfilePage() {
  const { token, helper, refreshHelper } = useApp();
  const [mode, setMode] = useState('menu'); // menu | login | register | forgot
  const [err, setErr] = useState(null);

  useEffect(() => {
    if (token && !helper) refreshHelper().then(setErr);
  }, [token, helper]);

  let body;
  if (token) {
    body = helper ? <ProfileEditor /> : (
      <View style={{ alignItems: 'center', marginTop: 60 }}>
        {err ? (
          <>
            <Text style={{ color: '#B91C1C', textAlign: 'center' }}>{err}</Text>
            <Button title="Retry" onPress={() => refreshHelper().then(setErr)} />
          </>
        ) : <ActivityIndicator size="large" color="#4F46E5" />}
      </View>
    );
  } else if (mode === 'login') {
    body = <LoginForm onBack={() => setMode('menu')} onForgot={() => setMode('forgot')} />;
  } else if (mode === 'register') {
    body = <RegisterForm onBack={() => setMode('menu')} />;
  } else if (mode === 'forgot') {
    body = <ForgotPasswordForm onBack={() => setMode('login')} />;
  } else {
    body = (
      <View style={{ marginTop: 40 }}>
        {/* <View style={styles.icon}> <Text style={{ fontSize: 44 }}>🛠️</Text> 
          <Image
                        source={require("../assets/icon.png")} // adjust path to your image
                        style={styles.logoImage}
                        resizeMode="contain"
                      />
        </View> */}
        <AppLogo size={110} style={styles.logo} />
        <Text style={styles.title}>Are you a helper?</Text>
        <Text style={styles.sub}>Login or register to list your service and get calls from people nearby.</Text>
        <Button title="Login as Helper" onPress={() => setMode('login')} />
        <Button title="Register as Helper" variant="outline" onPress={() => setMode('register')} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: 20, paddingTop: 56, paddingBottom: 40 }} keyboardShouldPersistTaps="handled">
      {body}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  logo: { alignSelf: 'center' },
  title: { textAlign: 'center', fontSize: 22, fontWeight: '800', color: '#111827', marginTop: 18 },
  sub: { textAlign: 'center', color: '#6B7280', marginTop: 8, marginBottom: 12, paddingHorizontal: 10 },
});