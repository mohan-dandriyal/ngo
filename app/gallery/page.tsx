import type { Metadata } from "next";
import GalleryLayout from "@/components/gallery/GalleryLayout";
import { gallery as galleryData } from "@/data/template.json";

export const metadata: Metadata = {
  title: "Impact Gallery",
  description: galleryData.hero.description,
};

export default function GalleryPage() {
  return <GalleryLayout />;
}
