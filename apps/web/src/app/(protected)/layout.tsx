"use client";
import { SignedIn, SignedOut, RedirectToSignIn } from '@clerk/nextjs';

export const dynamic = "force-dynamic";

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
      <SignedIn>
        <div className="mx-auto max-w-5xl p-6">
          {children}
        </div>
      </SignedIn>
    </>
  );
}