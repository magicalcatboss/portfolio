import fs from 'fs/promises';
import path from 'path';
import { PortfolioData } from '@/types';

const DATA_FILE = path.join(process.cwd(), 'data', 'portfolio.json');

export async function getPortfolioData(): Promise<PortfolioData> {
    // In development, we want fresh data every time because we might be editing the file
    // In production, Next.js might cache this, but for SSG it's fine.
    try {
        const data = await fs.readFile(DATA_FILE, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error("Failed to read portfolio data", error);
        throw new Error("Failed to read data");
    }
}
