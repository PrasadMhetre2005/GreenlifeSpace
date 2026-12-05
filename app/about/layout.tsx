import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Greenlife Spaces",
  description: "Who we are and how we work.",
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
