import type { Metadata } from "next";
import { AgriHome } from "@/components/marketing/agri-home";

export const metadata: Metadata = {
  title: "Home",
  description:
    "SuperGreen Plantation delivers Agawood, TJC Mango, and Smart Polytunnel programs with managed agricultural investment pathways.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Sri Lanka agriculture investment",
    "Agawood project",
    "TJC mango plantation",
    "smart polytunnel development",
    "managed plantation programs",
  ],
};

export default function Home() {
  return <AgriHome />;
}
