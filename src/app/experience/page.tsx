import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ExperienceSection } from "@/components/ExperienceSection";

export const metadata: Metadata = { title: "Experience | Ruthika Aliminati" };

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20"><ExperienceSection standalone /></main>
      <Footer />
    </>
  );
}
