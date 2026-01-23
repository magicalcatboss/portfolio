import { getPortfolioData } from "@/lib/data";
import { Navbar } from "@/components/Navbar";
import { ActivitySection } from "@/components/Sections";

export default async function ActivitiesPage() {
    const data = await getPortfolioData();

    return (
        <main className="min-h-screen relative z-0 pt-20">
            <Navbar />

            <ActivitySection data={data.activities} />
        </main>
    );
}
