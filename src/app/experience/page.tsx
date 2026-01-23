import { getPortfolioData } from "@/lib/data";
import { Navbar } from "@/components/Navbar";
import { ExperienceSection } from "@/components/Sections";

export default async function ExperiencePage() {
    const data = await getPortfolioData();

    return (
        <main className="min-h-screen relative z-0 pt-20">
            <Navbar />

            <ExperienceSection data={data.experience} />
        </main>
    );
}
