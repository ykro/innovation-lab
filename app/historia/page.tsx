import type { Metadata } from "next";
import History from "@/components/History";

export const metadata: Metadata = {
  title: "Historia",
  description:
    "Recorrido del Laboratorio de Innovación de Universidad Galileo desde su fundación en diciembre de 2012.",
  alternates: { canonical: "/historia" },
};

export default function HistoryPage() {
  return (
    <main id="main-content" className="flex-1" tabIndex={-1}>
      <History standalone />
    </main>
  );
}
