import * as React from 'react';
import { FlowzenLogo } from '@/components/common/FlowzenLogo';

export function GuestLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between p-6 sm:p-10">
      <header className="mx-auto w-full max-w-5xl">
        <FlowzenLogo />
      </header>
      <main className="mx-auto w-full max-w-lg py-10">{children}</main>
      <footer className="mx-auto w-full max-w-5xl text-center text-xs text-muted-foreground">
        FLOWZEN · Work Smarter. Flow Better.
      </footer>
    </div>
  );
}
