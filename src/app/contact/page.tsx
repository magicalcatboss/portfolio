import { getPortfolioData } from "@/lib/data";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/Sections";

export default async function ContactPage() {
    const data = await getPortfolioData();

    return (
        <main className="min-h-screen relative z-0 pt-20 flex flex-col items-center justify-center">
            <Navbar />

            <ContactSection data={data.about.social} />
        </main>
    );
}
