import { useCallback, useState } from 'react';
import { encrypt, decrypt, hashPassword } from '@/lib/encryption';

export function useEncryption() {
  const [isProcessing, setIsProcessing] = useState(false);

  const encryptData = useCallback(async (data: string, password: string): Promise<string> => {
    setIsProcessing(true);
    try {
      return await encrypt(data, password);
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const decryptData = useCallback(async (encrypted: string, password: string): Promise<string> => {
    setIsProcessing(true);
    try {
      return await decrypt(encrypted, password);
    } finally {
      setIsProcessing(false);
    }
  }, []);

  const hash = useCallback(async (password: string): Promise<string> => {
    return hashPassword(password);
  }, []);

  return { encryptData, decryptData, hash, isProcessing };
}