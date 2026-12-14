import "@fontsource-variable/cormorant-garamond/wght.css";
import "@fontsource-variable/inter/wght.css";
import { notFound } from "next/navigation";
import { TypographyPreview } from "@/features/typography-preview/typography-preview";

export default function TypographyA() {
  if (process.env.NODE_ENV !== "development") notFound();
  return (
    <TypographyPreview
      display="Cormorant Garamond Variable"
      interfaceFont="Inter Variable"
    />
  );
}
