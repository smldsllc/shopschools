"use client";
import { SignedIn, SignedOut, RedirectToSignIn } from '@clerk/nextjs';

export const dynamic = "force-dynamic";

export default function LeadsPage() {
  return (
    <main className="p-6">
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
      <SignedIn>
        <h1 className="text-xl font-semibold mb-4">Leads</h1>
        <div className="rounded border p-6">
          <p className="text-sm text-gray-600">Realtime table will appear here.</p>
        </div>
      </SignedIn>
    </main>
  );
}