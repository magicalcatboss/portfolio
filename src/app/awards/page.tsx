import { getPortfolioData } from "@/lib/data";
import { Navbar } from "@/components/Navbar";
import { AwardSection } from "@/components/Sections";

export default async function AwardsPage() {
    const data = await getPortfolioData();

    return (
        <main className="min-h-screen relative z-0 pt-20">
            <Navbar />

            <AwardSection data={data.awards} />
        </main>
    );
}
