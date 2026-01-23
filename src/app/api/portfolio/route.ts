import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import { PortfolioData } from '@/types';

const DATA_FILE = path.join(process.cwd(), 'data', 'portfolio.json');

async function getData(): Promise<PortfolioData> {
    const data = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(data);
}

export async function GET() {
    try {
        const data = await getData();
        return NextResponse.json(data);
    } catch (error) {
        console.error("Error reading data:", error);
        return NextResponse.json({ error: 'Failed to fetch data' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const authHeader = request.headers.get('Authorization');

        // Simple environment variable check or default
        const adminPassword = process.env.ADMIN_PASSWORD || "admin123";

        if (authHeader !== `Bearer ${adminPassword}`) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Basic validation could go here
        const newData = body as PortfolioData;

        await fs.writeFile(DATA_FILE, JSON.stringify(newData, null, 2), 'utf-8');

        return NextResponse.json({ success: true, data: newData });
    } catch (error) {
        console.error("Error saving data:", error);
        return NextResponse.json({ error: 'Failed to save data' }, { status: 500 });
    }
}
