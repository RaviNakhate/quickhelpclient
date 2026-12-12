import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getMe, setToken as setApiToken, setApiLocation } from '../services/api';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export function AppProvider({ children }) {
  const [ready, setReady] = useState(false);
  const [location, setLocation] = useState(null); // { state, city }
  const [token, setTokenState] = useState(null);
  const [helper, setHelper] = useState(null);

  const signOut = useCallback(async () => {
    setApiToken(null);
    setTokenState(null);
    setHelper(null);
    await AsyncStorage.removeItem('qh_token');
  }, []);

  const refreshHelper = useCallback(async () => {
    try {
      setHelper(await getMe());
      return null;
    } catch (e) {
      if (e.status === 401) await signOut();
      return e.message;
    }
  }, [signOut]);

  useEffect(() => {
    (async () => {
      try {
        const [loc, tok] = await Promise.all([
          AsyncStorage.getItem('qh_location'),
          AsyncStorage.getItem('qh_token'),
          new Promise((r) => setTimeout(r, 1500)), // splash minimum time
        ]);
        if (loc) { const l = JSON.parse(loc); setApiLocation(l); setLocation(l); }
        if (tok) { setApiToken(tok); setTokenState(tok); await refreshHelper(); }
      } catch (_) {}
      setReady(true);
    })();
  }, []);

  const chooseLocation = async (loc) => {
    setApiLocation(loc);
    setLocation(loc);
    await AsyncStorage.setItem('qh_location', JSON.stringify(loc));
  };

  const signIn = async (tok, h) => {
    setApiToken(tok);
    setTokenState(tok);
    setHelper(h);
    await AsyncStorage.setItem('qh_token', tok);
  };

  return (
    <Ctx.Provider value={{ ready, location, chooseLocation, token, helper, setHelper, signIn, signOut, refreshHelper }}>
      {children}
    </Ctx.Provider>
  );
}
