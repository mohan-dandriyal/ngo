import type { Metadata } from "next";
import CausesLayout from "@/components/causes/CausesLayout";
import { causes as causesData } from "@/data/template.json";

export const metadata: Metadata = {
  title: "Our Causes",
  description: causesData.intro.description,
};

export default function OurCausesPage() {
  return <CausesLayout />;
}
