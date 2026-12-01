import { notFound } from "next/navigation";
import { blog } from "@/data/template.json";
import BlogDetails from "@/components/blog/BlogDetails";
import type { Blog, BlogDetail } from "@/types/template.type";
import InnerPagesBanner from "../layouts/InnerPageBanner";

const posts = blog.blog as Blog[];
const blogDetails = blog.blogDetails as Record<string, BlogDetail>;

interface BlogDetailsLayoutProps {
  slug: string;
}

export default async function BlogDetailsLayout({ slug }: BlogDetailsLayoutProps) {
  const index = posts.findIndex((p) => p.slug === slug);

  if (index === -1) notFound();

  const post = posts[index];
  const prev =
    posts.length > 1 ? posts[(index - 1 + posts.length) % posts.length] : null;
  const next = posts.length > 1 ? posts[(index + 1) % posts.length] : null;

  return (
    <>
      <InnerPagesBanner
        image={post.image || blog.blogDetailsHero.image}
        breadcrumbs={[
          ...(blog.blogDetailsHero.breadcrumbs ?? []),
          { label: post.title },
        ]}
      >
        {post.title}
      </InnerPagesBanner>
      <BlogDetails
        post={post}
        prev={prev}
        next={next}
        detail={blogDetails[slug]}
      />
    </>
  );
}
