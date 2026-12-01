"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { FiChevronRight, FiHome } from "react-icons/fi";
import type { BreadcrumbItem, innerPagesBannerProps } from "@/types/template.type";
import MainContainer from "../ui/MainContainer";

const EASE = [0.22, 1, 0.36, 1] as const;

const SEGMENT_LABELS: Record<string, string> = {
  about: "About Us",
  "our-programs": "Programs",
  projects: "Programs",
  "our-causes": "Our Causes",
  volunteer: "Volunteer",
  gallery: "Gallery",
  blog: "Blog",
  contact: "Contact",
  "our-work": "Our Work",
  "success-stories": "Success Stories",
};

function formatSegment(segment: string): string {
  if (SEGMENT_LABELS[segment]) return SEGMENT_LABELS[segment];
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export default function InnerPagesBanner({
  children,
  image,
  breadcrumbs,
}: innerPagesBannerProps) {
  const reduce = useReducedMotion();
  const pathname = usePathname();

  const items: BreadcrumbItem[] = React.useMemo(() => {
    if (breadcrumbs && breadcrumbs.length > 0) return breadcrumbs;

    const segments = (pathname || "").split("/").filter(Boolean);
    const trail: BreadcrumbItem[] = [{ label: "Home", href: "/" }];

    segments.forEach((seg, index) => {
      const isLast = index === segments.length - 1;
      const href = "/" + segments.slice(0, index + 1).join("/");
      const label =
        isLast && typeof children === "string" && children.trim().length > 0
          ? children
          : formatSegment(seg);

      trail.push({
        label,
        href: isLast ? undefined : href,
      });
    });

    return trail;
  }, [breadcrumbs, pathname, children]);

  return (
    <section className="relative flex min-h-72 w-full items-center overflow-hidden bg-[#0f291e] pt-32 pb-8 sm:min-h-80 sm:pt-36 sm:pb-10 lg:min-h-120">
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: reduce ? 1 : 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.2, ease: EASE }}
        >
          <Image
            src={image}
            fill
            priority
            sizes="100vw"
            alt=""
            className="object-cover object-center brightness-[1.02]"
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-b from-[#0f291e]/65 to-[#0f291e]/85"
        />
      </div>

      <MainContainer className="relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="font-display text-balance wrap-anywhere text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {children}
          </h1>

          {/* Breadcrumb Navigation */}
          {items.length > 1 && (
            <nav
              aria-label="Breadcrumb"
              className="mt-4 flex justify-center sm:mt-5"
            >
              <ol className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-[#0f291e]/10 bg-white/90 px-5 py-2 text-xs font-semibold tracking-wide text-[#0f291e]/80 shadow-xs backdrop-blur-md sm:text-sm">
                {items.map((item, idx) => {
                  const isLast = idx === items.length - 1;
                  return (
                    <li
                      key={`${item.label}-${idx}`}
                      className="inline-flex min-w-0 items-center gap-2"
                    >
                      {idx > 0 && (
                        <FiChevronRight
                          aria-hidden="true"
                          size={14}
                          className="shrink-0 text-[#0f291e]/30"
                        />
                      )}
                      {item.href && !isLast ? (
                        <Link
                          href={item.href}
                          className="inline-flex items-center gap-1.5 text-[#0f291e]/75 transition-colors hover:text-[#d96b43]"
                        >
                          {idx === 0 && (
                            <FiHome
                              aria-hidden="true"
                              size={13}
                              className="text-[#d96b43]"
                            />
                          )}
                          <span>{item.label}</span>
                        </Link>
                      ) : (
                        <span
                          aria-current="page"
                          className="min-w-0 wrap-anywhere font-bold text-[#0f291e]"
                        >
                          {item.label}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}
        </div>
      </MainContainer>
    </section>
  );
}
