import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-8">
      <header className="flex w-full max-w-5xl items-center justify-between py-4">
        <h1 className="text-xl font-semibold">Shop Schools - Admin</h1>
        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </header>
      <section className="w-full max-w-5xl">
        <SignedOut>
          <div className="flex flex-col items-start gap-4 rounded border p-6">
            <h2 className="text-lg font-medium">Welcome</h2>
            <p className="text-sm text-gray-600">Sign in to view and accept leads.</p>
            <SignInButton mode="modal">Sign in</SignInButton>
          </div>
        </SignedOut>
        <SignedIn>
          <div className="rounded border p-6">
            <p className="text-sm text-gray-600">Dashboard scaffold ready. Realtime leads table coming next.</p>
          </div>
        </SignedIn>
      </section>
    </main>
  );
}
