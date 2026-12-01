import type { Metadata } from "next";
import React from "react";
import BlogSections from "@/components/blog/BlogSections";
import { blog as blogData } from "@/data/template.json";

export const metadata: Metadata = {
  title: "Field Journal & Blog",
  description: blogData.hero.description,
};

function Blog() {
  return <BlogSections />;
}

export default Blog;
