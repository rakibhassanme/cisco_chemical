import { CareersView } from "@/modules/careers/views/career-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join the team building the next generation of industrial chemistry at Cisco Chemical.",
  alternates: { canonical: "/careers" },
};

const Career = () => {
  return <CareersView />;
};

export default Career;
