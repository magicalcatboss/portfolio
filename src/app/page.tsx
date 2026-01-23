import { getPortfolioData } from "@/lib/data";
import { Navbar } from "@/components/Navbar";
import { AboutSection } from "@/components/Sections";

export default async function Home() {
  const data = await getPortfolioData();

  return (
    <main className="min-h-screen relative z-0 flex flex-col items-center pt-40 pb-10">
      <Navbar />

      <AboutSection data={data.about} />

      <footer className="mt-auto text-center text-slate-500 text-sm w-full py-4">
        <p>&copy; {new Date().getFullYear()} {data.about.name}. All rights reserved.</p>
      </footer>
    </main>
  );
}
