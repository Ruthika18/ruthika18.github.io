import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = { title: "Contact | Ruthika Aliminati" };

export default function Page() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20"><Contact standalone /></main>
      <Footer />
    </>
  );
}
