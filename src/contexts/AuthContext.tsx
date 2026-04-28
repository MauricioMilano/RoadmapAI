import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import type { AIProvider } from '@/types';
import { encrypt, decrypt, hashPassword } from '@/lib/encryption';
import {
  savePasswordHash,
  loadPasswordHash,
  saveEncryptedProvider,
  loadEncryptedProvider,
  saveProvider,
  loadProvider,
  clearAllData,
} from '@/lib/storage';

interface AuthState {
  isAuthenticated: boolean;
  isConfigured: boolean;
  hasPassword: boolean;
  provider: AIProvider | null;
  isLoading: boolean;
  error: string | null;
}

type AuthAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_AUTHENTICATED'; payload: boolean }
  | { type: 'SET_CONFIGURED'; payload: boolean }
  | { type: 'SET_PROVIDER'; payload: AIProvider | null }
  | { type: 'SET_HAS_PASSWORD'; payload: boolean }
  | { type: 'INIT_STATE'; payload: Partial<AuthState> };

const initialState: AuthState = {
  isAuthenticated: false,
  isConfigured: false,
  hasPassword: false,
  provider: null,
  isLoading: true,
  error: null,
};

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SET_AUTHENTICATED':
      return { ...state, isAuthenticated: action.payload };
    case 'SET_CONFIGURED':
      return { ...state, isConfigured: action.payload };
    case 'SET_PROVIDER':
      return { ...state, provider: action.payload };
    case 'SET_HAS_PASSWORD':
      return { ...state, hasPassword: action.payload };
    case 'INIT_STATE':
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

interface AuthContextType extends AuthState {
  configureProvider: (provider: AIProvider) => Promise<void>;
  setMasterPassword: (password: string) => Promise<void>;
  unlock: (password: string) => Promise<boolean>;
  lock: () => void;
  clearAll: () => void;
  updateProvider: (provider: AIProvider) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Initialize on mount
  useEffect(() => {
    const init = async () => {
      const hasPassword = !!loadPasswordHash();
      const provider = loadProvider();

      dispatch({
        type: 'INIT_STATE',
        payload: {
          hasPassword,
          isConfigured: !!provider,
          provider,
          isAuthenticated: !hasPassword, // No password = auto-authenticated
          isLoading: false,
        },
      });
    };
    init();
  }, []);

  const configureProvider = useCallback(async (provider: AIProvider) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      if (state.hasPassword) {
        // We need the password to encrypt - this should be called after unlock
        saveProvider(provider);
      } else {
        saveProvider(provider);
      }
      dispatch({ type: 'SET_PROVIDER', payload: provider });
      dispatch({ type: 'SET_CONFIGURED', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to save provider configuration' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [state.hasPassword]);

  const setMasterPassword = useCallback(async (password: string) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const hash = await hashPassword(password);
      savePasswordHash(hash);

      // Re-encrypt provider if exists
      const provider = loadProvider();
      if (provider) {
        const encrypted = await encrypt(JSON.stringify(provider), password);
        saveEncryptedProvider(encrypted);
        saveProvider(provider);
      }

      dispatch({ type: 'SET_HAS_PASSWORD', payload: true });
      dispatch({ type: 'SET_AUTHENTICATED', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to set master password' });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const unlock = useCallback(async (password: string): Promise<boolean> => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const storedHash = loadPasswordHash();
      if (!storedHash) {
        dispatch({ type: 'SET_AUTHENTICATED', payload: true });
        return true;
      }

      const inputHash = await hashPassword(password);
      if (inputHash !== storedHash) {
        dispatch({ type: 'SET_ERROR', payload: 'Invalid master password' });
        return false;
      }

      // Decrypt provider if encrypted
      const encryptedProvider = loadEncryptedProvider();
      if (encryptedProvider) {
        const decrypted = await decrypt(encryptedProvider, password);
        const provider = JSON.parse(decrypted) as AIProvider;
        saveProvider(provider);
        dispatch({ type: 'SET_PROVIDER', payload: provider });
        dispatch({ type: 'SET_CONFIGURED', payload: true });
      }

      dispatch({ type: 'SET_AUTHENTICATED', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });
      return true;
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to unlock' });
      return false;
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, []);

  const lock = useCallback(() => {
    dispatch({ type: 'SET_AUTHENTICATED', payload: false });
    dispatch({ type: 'SET_PROVIDER', payload: null });
  }, []);

  const clearAll = useCallback(() => {
    clearAllData();
    dispatch({
      type: 'INIT_STATE',
      payload: { ...initialState, isLoading: false },
    });
  }, []);

  const updateProvider = useCallback((provider: AIProvider) => {
    saveProvider(provider);
    dispatch({ type: 'SET_PROVIDER', payload: provider });
    dispatch({ type: 'SET_CONFIGURED', payload: true });
  }, []);

  return (
    <AuthContext.Provider
      value={{
        ...state,
        configureProvider,
        setMasterPassword,
        unlock,
        lock,
        clearAll,
        updateProvider,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}