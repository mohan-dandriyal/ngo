"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { FiArrowUpRight, FiClock } from "react-icons/fi";
import MainContainer from "../ui/MainContainer";
import { OutlineButton } from "@/components/ui/Button";
import { SectionTitle, SectionDescription, SectionBadge } from "../SectionHeader";
import { blog as blogData, home as homeData } from "@/data/template.json";
import type { Blog } from "@/types/template.type";

const posts = (blogData.blog as Blog[]).slice(0, 3);
const EASE = [0.22, 1, 0.36, 1] as const;

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

function BlogSection() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.1 } },
  };
  const fadeUp: Variants = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
  };

  const leadPost = posts[0];
  const sidePosts = posts.slice(1, 3);

  return (
    <section className="overflow-hidden bg-[#ffffff] py-18" aria-labelledby="blog-heading">
      <MainContainer>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {/* Heading row */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
          >
            <div className="max-w-3xl">
              <SectionBadge>{homeData.blogSection.badge}</SectionBadge>
              <SectionTitle id="blog-heading">{homeData.blogSection.title}</SectionTitle>
              <SectionDescription>{homeData.blogSection.description}</SectionDescription>
            </div>

            {homeData.blogSection.buttonHref && (
              <OutlineButton href={homeData.blogSection.buttonHref}>
                <span>{homeData.blogSection.buttonLabel}</span>
                <FiArrowUpRight
                  aria-hidden="true"
                  className="text-lg transition-transform duration-200 group-hover:rotate-45"
                />
              </OutlineButton>
            )}
          </motion.div>

          {/* Unique Editorial Newsroom Layout (Minimum Cards) */}
          <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Lead Dispatch Story */}
            {leadPost && (
              <motion.article
                variants={fadeUp}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#0f291e]/10 bg-[#fbfafa] p-6 shadow-sm transition-all duration-500 hover:border-[#d96b43]/35 hover:bg-white hover:shadow-xl sm:p-8 lg:col-span-7"
              >
                <div>
                  <Link
                    href={`/blog/${leadPost.slug}`}
                    className="relative block aspect-16/10 w-full overflow-hidden rounded-2xl bg-[#0f291e]"
                  >
                    <Image
                      src={leadPost.image}
                      alt={leadPost.title}
                      fill
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f291e]/65 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#0f291e] shadow-xs">
                      {leadPost.category}
                    </span>
                    <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 text-xs font-medium text-white/90">
                      <FiClock size={12} className="text-[#f4a261]" />
                      {leadPost.readTime}
                    </span>
                  </Link>

                  <div className="mt-6">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#d96b43]">
                      Featured Dispatch • {formatDate(leadPost.publishedAt)}
                    </p>

                    <Link href={`/blog/${leadPost.slug}`}>
                      <h3 className="font-display mt-3 text-2xl font-bold leading-tight tracking-tight text-[#0f291e] transition-colors group-hover:text-[#d96b43] sm:text-3xl">
                        {leadPost.title}
                      </h3>
                    </Link>

                    <p className="mt-3 text-base leading-relaxed text-[#0f291e]/75">
                      {leadPost.excerpt}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-[#0f291e]/10 pt-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0f291e] text-xs font-bold text-white">
                      {leadPost.author.charAt(0)}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0f291e]">
                        {leadPost.author}
                      </p>
                      <p className="text-[11px] text-[#0f291e]/60">
                        {leadPost.authorRole || "Field Reporter"}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/blog/${leadPost.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0f291e] transition-colors hover:text-[#d96b43]"
                  >
                    <span>Read Article</span>
                    <FiArrowUpRight size={16} />
                  </Link>
                </div>
              </motion.article>
            )}

            {/* Right: Curated Field Stories (Border-light stream) */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div className="flex flex-col gap-6">
                {sidePosts.map((post) => (
                  <motion.article
                    key={post.id}
                    variants={fadeUp}
                    className="group relative flex flex-col gap-4 rounded-3xl border border-[#0f291e]/8 bg-[#fbfafa] p-5 transition-all duration-400 hover:border-[#d96b43]/35 hover:bg-white hover:shadow-lg sm:p-6"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-bold uppercase tracking-[0.12em] text-[#2d6a4f]">
                            {post.category}
                          </span>
                          <span className="text-[#0f291e]/30">•</span>
                          <span className="text-[#0f291e]/60">
                            {formatDate(post.publishedAt)}
                          </span>
                        </div>

                        <Link href={`/blog/${post.slug}`}>
                          <h4 className="font-display mt-2 text-lg font-bold leading-snug tracking-tight text-[#0f291e] transition-colors group-hover:text-[#d96b43] sm:text-xl">
                            {post.title}
                          </h4>
                        </Link>

                        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#0f291e]/70 sm:text-sm">
                          {post.excerpt}
                        </p>
                      </div>

                      <Link
                        href={`/blog/${post.slug}`}
                        className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[#0f291e] sm:h-24 sm:w-24"
                      >
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          sizes="96px"
                          className="object-cover transition-transform duration-500 group-hover:scale-108"
                        />
                      </Link>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#0f291e]/8 pt-3 text-xs">
                      <span className="inline-flex items-center gap-1 text-[#0f291e]/60">
                        <FiClock size={11} className="text-[#d96b43]" />
                        {post.readTime}
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 font-bold uppercase tracking-[0.12em] text-[#0f291e] transition-colors group-hover:text-[#d96b43]"
                      >
                        <span>Read Note</span>
                        <FiArrowUpRight size={14} />
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </div>

              {/* Newsletter Callout Strip */}
              <motion.div
                variants={fadeUp}
                className="rounded-3xl border border-[#0f291e]/8 bg-[#ffffff] p-6 shadow-xs"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#0f291e]">
                      Weekly Field Dispatch
                    </p>
                    <p className="font-editorial mt-1 text-sm italic text-[#0f291e]/70">
                      Direct stories and financial updates from village workers.
                    </p>
                  </div>
                  <Link
                    href="/blog"
                    className="shrink-0 rounded-full bg-[#0f291e] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#d96b43]"
                  >
                    View Archive
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </MainContainer>
    </section>
  );
}

export default BlogSection;
