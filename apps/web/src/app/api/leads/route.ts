import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
	const payload = await req.json();
	const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000';
	const res = await fetch(`${baseUrl}/api/leads`, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(payload)
	});
	const data = await res.json();
	return NextResponse.json(data, { status: res.status });
}