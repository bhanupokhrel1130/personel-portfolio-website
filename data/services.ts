import {
  BarChart3,
  Bot,
  Megaphone,
  Rocket,
  Search,
  Share2,
} from "lucide-react";

export const services = [
  {
    slug: "ai-marketing-strategy",
    title: "AI Marketing Strategy",
    icon: Rocket,
    image: "/images/services/ai-marketing.webp",
    short:
      "Build a practical AI-powered marketing roadmap that turns data, content, and campaigns into measurable growth.",
    benefits: [
      "Clear positioning and growth priorities",
      "AI-supported customer journey mapping",
      "Smarter campaign planning with faster execution",
      "Better decision-making from marketing data",
    ],
    process: [
      "Audit your current marketing channels and funnel",
      "Identify AI opportunities across content, targeting, and automation",
      "Create a 30-90 day marketing execution roadmap",
      "Review performance and refine the strategy",
    ],
    audience:
      "Founders, local businesses, coaches, consultants, and growing brands that want a modern marketing system.",
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    icon: Share2,
    image: "/images/services/social-media.webp",
    short:
      "Plan, create, and optimize social content that builds authority and attracts the right audience.",
    benefits: [
      "Consistent brand presence",
      "Content calendars built around business goals",
      "Higher engagement with AI-assisted creative direction",
      "Platform-specific growth recommendations",
    ],
    process: [
      "Define brand voice and audience segments",
      "Plan weekly and monthly content pillars",
      "Create campaign ideas and posting workflows",
      "Measure reach, engagement, and lead signals",
    ],
    audience:
      "Businesses that need a stronger online presence across Facebook, Instagram, LinkedIn, or emerging channels.",
  },
  {
    slug: "seo-optimization",
    title: "SEO Optimization",
    icon: Search,
    image: "/images/services/seo.webp",
    short:
      "Improve search visibility with technical SEO, content planning, and AI-assisted keyword intelligence.",
    benefits: [
      "Better organic visibility",
      "Search-focused content structure",
      "Technical and on-page SEO improvements",
      "Long-term traffic growth strategy",
    ],
    process: [
      "Review website health and search performance",
      "Map keywords to high-intent pages",
      "Optimize page titles, structure, and content",
      "Track rankings and improve content over time",
    ],
    audience:
      "Service businesses, personal brands, and companies that want sustainable inbound traffic.",
  },
  {
    slug: "paid-ads-consulting",
    title: "Paid Ads Consulting",
    icon: Megaphone,
    image: "/images/services/paid-ads.webp",
    short:
      "Design smarter ad funnels with better targeting, messaging, landing pages, and budget decisions.",
    benefits: [
      "Sharper audience targeting",
      "Improved ad creative and offer messaging",
      "Budget guidance for campaigns",
      "Conversion-focused funnel recommendations",
    ],
    process: [
      "Assess the offer, audience, and current ad setup",
      "Improve campaign structure and creative angles",
      "Recommend landing page and tracking fixes",
      "Analyze performance and scale what works",
    ],
    audience:
      "Businesses running or preparing to run Meta, Google, or other paid campaigns.",
  },
  {
    slug: "content-marketing",
    title: "Content Marketing",
    icon: BarChart3,
    image: "/images/services/content-marketing.webp",
    short:
      "Turn expertise into content systems that educate, build trust, and support sales conversations.",
    benefits: [
      "Authority-building content plans",
      "Efficient AI-assisted research and drafting workflows",
      "Reusable content for multiple platforms",
      "Clear messaging across the customer journey",
    ],
    process: [
      "Clarify audience problems and content themes",
      "Build content pillars and topic clusters",
      "Create a publishing workflow",
      "Review performance and refresh high-value content",
    ],
    audience:
      "Experts, consultants, agencies, and brands that want consistent thought leadership.",
  },
  {
    slug: "ai-automation-for-business",
    title: "AI Automation for Business",
    icon: Bot,
    image: "/images/services/ai-automation.webp",
    short:
      "Automate repetitive marketing and business tasks with practical AI workflows that save time.",
    benefits: [
      "Less manual work across daily operations",
      "Faster lead follow-up and content workflows",
      "Simple AI systems your team can actually use",
      "More consistent customer communication",
    ],
    process: [
      "Find repetitive tasks and workflow bottlenecks",
      "Design simple AI-assisted automation flows",
      "Prepare handoff documentation and usage guidance",
      "Monitor results and improve the workflow",
    ],
    audience:
      "Small businesses and teams that want to save time without adding complex software overhead.",
  },
] as const;

export type Service = (typeof services)[number];
