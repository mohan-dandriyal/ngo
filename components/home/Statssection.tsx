"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import CountUp from "react-countup";
import MainContainer from "../ui/MainContainer";
import { SectionBadge, SectionDescription, SectionTitle } from "../SectionHeader";
import { home as homeData } from "@/data/template.json";
import type { HomePageData } from "@/types/template.type";

const data = homeData as HomePageData;
const statsSection = data.statsSection;
const EASE = [0.22, 1, 0.36, 1] as const;

function StatsSection() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.14 } },
  };

  const floatIn: Variants = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
  };

  return (
    <section aria-labelledby="growth-heading">
      <MainContainer>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="text-center"
        >
          <div className="mx-auto flex max-w-3xl flex-col items-center">
            <SectionBadge light>{statsSection.badge}</SectionBadge>
            <SectionTitle id="growth-heading" light>
              {statsSection.title}
            </SectionTitle>
            <SectionDescription light>
              {statsSection.description}
            </SectionDescription>
          </div>

          {/* Unique Typographic Impact Ribbon (Zero Box Cards) */}
          <dl className="mt-14 grid grid-cols-1 divide-y divide-white/15 md:grid-cols-3 md:divide-y-0 md:divide-x md:divide-white/20">
            {statsSection.stats.map((st) => (
              <motion.div
                key={st.label}
                variants={floatIn}
                className="flex flex-col items-center justify-center px-6 py-8 text-center sm:px-8 sm:py-10"
              >
                <dd className="font-display text-5xl font-black tracking-tight text-[#f4a261] tabular-nums sm:text-6xl lg:text-7xl">
                  <CountUp
                    end={st.end}
                    suffix={st.suffix}
                    duration={reduce ? 0 : 2.4}
                    separator=","
                    enableScrollSpy
                    scrollSpyOnce
                  />
                </dd>
                <dt className="mt-3 text-lg font-bold uppercase tracking-[0.08em] text-white sm:text-xl">
                  {st.label}
                </dt>
                {st.description && (
                  <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-white/80">
                    {st.description}
                  </p>
                )}
              </motion.div>
            ))}
          </dl>
        </motion.div>
      </MainContainer>
    </section>
  );
}

export default StatsSection;
