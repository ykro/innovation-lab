import type { Metadata } from "next";
import ResearchPage from "@/components/ResearchPage";

export const metadata: Metadata = {
  title: "Research Interests · Innovation Lab · Universidad Galileo",
  description:
    "Active research lines at Universidad Galileo's Innovation Lab: mechanistic interpretability of open-weight models (Plato's Key), computing education in cloud courses (EduCloud), and K'iche'–Spanish open-weight NLP (Tzij).",
};

export default function ResearchRoute() {
  return <ResearchPage />;
}
