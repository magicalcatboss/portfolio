import { getPortfolioData } from "@/lib/data";
import { Navbar } from "@/components/Navbar";
import { ProjectSection } from "@/components/Sections";

export default async function ProjectsPage() {
    const data = await getPortfolioData();

    return (
        <main className="min-h-screen relative z-0 pt-20">
            <Navbar />

            <ProjectSection data={data.projects} />
        </main>
    );
}
