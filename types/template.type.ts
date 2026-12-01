import type { ReactNode } from "react";

export interface aboutSection {
  image: string;
  badge: string;
  title: string;
  description: string | string[];
  highlights?: string[];
  buttonText?: string;
  profileImage?: string;
  name?: string;
  role?: string;
  experienceYears?: string;
  experienceLabel?: string;
}

export interface WhereBeganSection {
  image_left: string;
  image_right: string;
  badge: string;
  title: string;
  description: string | string[];
  image_left_alt: string;
  image_left_title: string;
  image_left_description: string;
  image_right_alt: string;
  image_right_title: string;
  image_right_description: string;
}

export interface MissionVisionSection {
  image: string;
  imageAlt: string;
  visionImage?: string;
  visionImageAlt?: string;
  mission: {
    badge: string;
    title: string;
    description: string | string[];
    points?: string[];
  };
  vision: {
    badge: string;
    title: string;
    description: string | string[];
    points?: string[];
  };
}

export interface CoreValueItem {
  number: string;
  title: string;
  description: string;
}

export interface AboutBanner {
  aboutBannerTitle: string;
  aboutBannerSubtitle?: string;
  aboutBannerImage: string;
  breadcrumbs?: BreadcrumbItem[];
}

export interface Blog {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  authorRole?: string;
  publishedAt: string;
  readTime: string;
  image: string;
  featured?: boolean;
}

export interface BlogCardProps {
  blog: Blog;
  index?: number;
}

export interface DetailSection {
  image: string;
  title: string;
  description: string;
}

export interface BlogDetail {
  postDate?: string;
  profile?: string;
  authorRole?: string;
  lead?: string;
  quote?: string;
  keyTakeaways?: string[];
  sections: DetailSection[];
}

export interface BlogPageData {
  hero: {
    image: string;
    badge?: string;
    heroTitle: string;
    description?: string;
    breadcrumbs?: BreadcrumbItem[];
  };
  blogDetailsHero: {
    image: string;
    badge?: string;
    heroTitle: string;
    description?: string;
    breadcrumbs?: BreadcrumbItem[];
  };
  intro: {
    badge: string;
    title: string;
    description: string;
    searchPlaceholder: string;
    allPostsLabel: string;
    emptyTitle: string;
    emptyDescription: string;
    resetLabel: string;
  };
  blog: Blog[];
  blogDetails: Record<string, BlogDetail>;
}

export interface CauseDetailSection {
  title: string;
  description: string;
  image: string;
}

export interface CauseImpactMetric {
  value: string;
  label: string;
}

export interface CauseDetail {
  lead: string;
  overview: string[];
  quote: string;
  location: string;
  timeline: string;
  beneficiaries: string;
  highlights: string[];
  impactMetrics?: CauseImpactMetric[];
  sections: CauseDetailSection[];
}

export interface CauseItem {
  slug: string;
  title: string;
  category: string;
  location: string;
  impact: string;
  supporters: string;
  urgency: string;
  image: string;
  imageAlt: string;
  description: string;
  tint: string;
  featured?: boolean;
  detail: CauseDetail;
}

export interface CausesPageData {
  hero: {
    image: string;
    badge: string;
    title: string;
    description: string;
    breadcrumbs?: BreadcrumbItem[];
  };
  causeDetailsHero: {
    image: string;
    badge: string;
    title: string;
    description: string;
    breadcrumbs?: BreadcrumbItem[];
  };
  homeSection: {
    badge: string;
    title: string;
    description: string;
    buttonLabel: string;
    buttonHref: string;
  };
  intro: {
    badge: string;
    title: string;
    description: string;
  };
  cardLinkLabel: string;
  featuredLabel: string;
  causes: CauseItem[];
  cta: {
    eyebrow: string;
    title: string;
    description: string;
    buttonLabel: string;
    buttonHref: string;
  };
}

export type ContactIcon = "mail" | "phone" | "location";

export interface ContactDetail {
  icon: ContactIcon;
  label: string;
  value: string;
  subtext?: string;
  href: string;
}

export interface ContactReason {
  value: string;
  label: string;
}

export interface ContactPageData {
  hero: {
    image: string;
    badge?: string;
    title: string;
    description?: string;
    breadcrumbs?: BreadcrumbItem[];
  };
  intro: {
    badge: string;
    title: string;
    description: string;
  };
  contactDetails: ContactDetail[];
  officeHours: {
    badge: string;
    title: string;
    schedule: string;
    note: string;
  };
  form: {
    eyebrow: string;
    title: string;
    description?: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    reasonLabel: string;
    reasons: ContactReason[];
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    successTitle: string;
    successDescription: string;
    resetLabel: string;
  };
}

export interface GalleryItem {
  id: number;
  category: string;
  title: string;
  location?: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface GalleryPageData {
  hero: {
    image: string;
    badge?: string;
    title: string;
    description?: string;
    breadcrumbs?: BreadcrumbItem[];
  };
  intro: {
    badge: string;
    title: string;
    description: string;
  };
  allFilterLabel: string;
  items: GalleryItem[];
  cta: {
    eyebrow: string;
    title: string;
    description?: string;
    buttonLabel: string;
    buttonHref: string;
  };
}

export interface HeroSlide {
  id: number;
  badge: string;
  image: string;
  line1: string;
  line2: string;
  line3: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export interface StatItem {
  end: number;
  suffix: string;
  label: string;
  description?: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  location?: string;
  avatar: string;
  quote: string;
}

export interface SectionHeaderContent {
  badge: string;
  title: string;
  description: string;
  buttonLabel?: string;
  buttonHref?: string;
}

export interface HomePageData {
  heroSlides: HeroSlide[];
  heroStats: StatItem[];
  statsSection: {
    badge: string;
    title: string;
    description: string;
    stats: StatItem[];
  };
  worksSection: SectionHeaderContent;
  blogSection: SectionHeaderContent;
  testimonialsSection: {
    badge: string;
    title: string;
    description: string;
    rating: string;
    supportersCount: string;
  };
  testimonials: TestimonialItem[];
  ctaSection: {
    badge: string;
    title: string;
    description: string;
    primaryButton: { label: string; href: string };
    secondaryButton: { label: string; href: string };
  };
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface innerPagesBannerProps {
  children: ReactNode;
  image: string;
  breadcrumbs?: BreadcrumbItem[];
}

export interface OurWorkCard {
  label: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  buttonLabel: string;
  tint: string;
  metric?: string;
}

export interface WorkPillar {
  number: string;
  title: string;
  description: string;
  stat: string;
}

export interface OurWorkPageData {
  hero: {
    image: string;
    badge?: string;
    title: string;
    description?: string;
    breadcrumbs?: BreadcrumbItem[];
  };
  intro: {
    badge: string;
    title: string;
    description: string;
  };
  pillars: WorkPillar[];
  cards: OurWorkCard[];
  cta: {
    eyebrow: string;
    title: string;
    description?: string;
    buttonLabel: string;
    buttonHref: string;
  };
}

export interface ProgramStep {
  number: string;
  title: string;
  description: string;
}

export interface ProgramFaq {
  question: string;
  answer: string;
}

export interface SuccessStory {
  image: string;
  imageAlt: string;
  category: string;
  title: string;
  description: string;
  result: string;
  location?: string;
  top?: string;
}

export type ProgramCategory = "Education" | "Food" | "Health" | "Community";

export interface ProgramCampaign {
  id: number;
  title: string;
  category: ProgramCategory;
  image: string;
  imageAlt: string;
  description: string;
  raised: number;
  goal: number;
  donors: number;
  daysLeft: number;
  location?: string;
}

export interface ProgramsData {
  hero: {
    image: string;
    badge?: string;
    title: string;
    description?: string;
    breadcrumbs?: BreadcrumbItem[];
  };
  campaignsSection: {
    badge: string;
    title: string;
    description: string;
    buttonLabel: string;
    buttonHref: string;
  };
  campaigns: ProgramCampaign[];
  howWeWork: {
    badge: string;
    title: string;
    description: string;
    steps: ProgramStep[];
  };
  faqSection: {
    badge: string;
    title: string;
    description: string;
  };
  faqs: ProgramFaq[];
  successStories: {
    badge: string;
    title: string;
    description: string;
    stories: SuccessStory[];
  };
}

export interface ProjectDetailSection {
  title: string;
  description: string;
  image: string;
}

export interface ProjectImpactMetric {
  value: string;
  label: string;
}

export interface ProjectDetail {
  lead: string;
  overview?: string[];
  highlights?: string[];
  impactMetrics?: ProjectImpactMetric[];
  quote: string;
  location?: string;
  timeline?: string;
  beneficiaries?: string;
  sections: ProjectDetailSection[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  category: string;
  impact: string;
  location?: string;
  year?: string;
  tint: string;
  featured?: boolean;
  detail: ProjectDetail;
}

export interface ProjectPageData {
  hero: {
    image: string;
    badge?: string;
    title: string;
    description?: string;
    breadcrumbs?: BreadcrumbItem[];
  };
  projectDetailsHero: {
    image: string;
    badge?: string;
    title: string;
    description?: string;
    breadcrumbs?: BreadcrumbItem[];
  };
  intro: {
    badge: string;
    title: string;
    description: string;
  };
  cardLinkLabel: string;
  featuredLabel: string;
  projects: ProjectItem[];
  cta: {
    eyebrow: string;
    title: string;
    description: string;
    buttonLabel: string;
    buttonHref: string;
  };
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface SocialLinkItem {
  label: string;
  href: string;
  platform: "facebook" | "x" | "instagram" | "youtube" | "linkedin";
}

export interface SiteData {
  brand: {
    name: string;
    tagline: string;
    logoLight: string;
    logoDark: string;
    description: string;
  };
  header: {
    navLinks: NavLinkItem[];
    contactLink?: {
      label: string;
      href: string;
    };
    donateCta: {
      label: string;
      href: string;
    };
  };
  footer: {
    newsletter: {
      badge: string;
      title: string;
      description: string;
      placeholder: string;
      buttonLabel: string;
      successMessage: string;
    };
    companyHeading: string;
    companyLinks: NavLinkItem[];
    programsHeading: string;
    programLinks: NavLinkItem[];
    causesHeading: string;
    contact: {
      address: string;
      email: string;
      phone: string;
    };
    socials: SocialLinkItem[];
    copyright: string;
  };
}

export interface ImpactMetric {
  value: string;
  label: string;
  detail: string;
}

export interface FeaturedImpactStory {
  badge: string;
  title: string;
  location: string;
  quote: string;
  person: string;
  role: string;
  description: string[];
  image: string;
  imageAlt: string;
  metrics: { label: string; value: string }[];
}

export interface SuccessStoriesPageData {
  hero: {
    image: string;
    badge: string;
    title: string;
    description: string;
    breadcrumbs?: BreadcrumbItem[];
  };
  intro: {
    badge: string;
    title: string;
    description: string;
  };
  impactMetrics: ImpactMetric[];
  featuredStory: FeaturedImpactStory;
  stories: SuccessStory[];
  cta: {
    badge: string;
    title: string;
    description: string;
    buttonLabel: string;
    buttonHref: string;
  };
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  department: string;
  location: string;
  experience: string;
  image: string;
  imageAlt: string;
  bio: string;
  quote: string;
}

export interface TeamMoment {
  id: number;
  title: string;
  category: string;
  location: string;
  image: string;
  imageAlt: string;
  caption: string;
}

export interface VolunteerRole {
  id: string;
  title: string;
  commitment: string;
  location: string;
  description: string;
}

export interface VolunteerBenefit {
  number: string;
  title: string;
  description: string;
}

export interface VolunteerPageData {
  hero: {
    image: string;
    badge: string;
    title: string;
    description: string;
    breadcrumbs?: BreadcrumbItem[];
  };
  teamSection: {
    badge: string;
    title: string;
    description: string;
    members: TeamMember[];
  };
  momentsSection: {
    badge: string;
    title: string;
    description: string;
    moments: TeamMoment[];
  };
  benefitsSection: {
    badge: string;
    title: string;
    description: string;
    benefits: VolunteerBenefit[];
  };
  rolesSection: {
    badge: string;
    title: string;
    description: string;
    roles: VolunteerRole[];
  };
  cta: {
    eyebrow: string;
    title: string;
    description: string;
    buttonLabel: string;
    buttonHref: string;
  };
}
