import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Projects } from "@/components/Projects";

export const metadata: Metadata = { title: "Work | Ruthika Aliminati" };

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20"><Projects standalone /></main>
      <Footer />
    </>
  );
}
