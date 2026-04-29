import { Shield, ShieldCheck, ShieldAlert } from 'lucide-react';

interface EncryptionStatusProps {
  hasPassword: boolean;
  isAuthenticated: boolean;
}

export function EncryptionStatus({ hasPassword, isAuthenticated }: EncryptionStatusProps) {
  if (!hasPassword) {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent text-muted-foreground text-xs font-medium">
        <Shield className="w-3.5 h-3.5" />
        No encryption
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-status-warning text-status-warning text-xs font-medium">
        <ShieldAlert className="w-3.5 h-3.5" />
        Locked
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-status-encrypted text-status-encrypted text-xs font-medium">
      <ShieldCheck className="w-3.5 h-3.5" />
      Encrypted
    </div>
  );
}