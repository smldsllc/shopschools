"use client";
import Link from 'next/link';

export default function ProtectedIndex() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Dashboard</h1>
      <p className="text-sm text-gray-600">Use the links below to navigate:</p>
      <ul className="list-disc pl-5">
        <li><Link href="/leads" className="text-blue-600 hover:underline">Leads</Link></li>
      </ul>
    </div>
  );
}