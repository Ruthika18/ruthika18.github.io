import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { About } from "@/components/About";

export const metadata: Metadata = { title: "About | Ruthika Aliminati" };

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20"><About standalone /></main>
      <Footer />
    </>
  );
}
