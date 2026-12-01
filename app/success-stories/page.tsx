import type { Metadata } from "next";
import SuccessStoriesLayout from "@/components/success-stories/SuccessStoriesLayout";
import { successStories as storiesData } from "@/data/template.json";

export const metadata: Metadata = {
  title: "Success Stories",
  description: storiesData.hero.description,
};

export default function SuccessStoriesPage() {
  return <SuccessStoriesLayout />;
}
