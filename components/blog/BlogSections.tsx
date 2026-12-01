import React from "react";
import InnerPagesBanner from "../layouts/InnerPageBanner";
import { blog } from "@/data/template.json";
import BlogSection from "./BlogSection";

function BlogSections() {
  return (
    <div>
      <InnerPagesBanner
        image={blog.hero.image}
        breadcrumbs={blog.hero.breadcrumbs}
      >
        {blog.hero.heroTitle}
      </InnerPagesBanner>

      <BlogSection />
    </div>
  );
}

export default BlogSections;
