import "@fontsource-variable/fraunces/wght.css";
import "@fontsource-variable/manrope/wght.css";
import { notFound } from "next/navigation";
import { TypographyPreview } from "@/features/typography-preview/typography-preview";

export default function TypographyD() {
  if (process.env.NODE_ENV !== "development") notFound();
  return (
    <TypographyPreview
      display="Fraunces Variable"
      interfaceFont="Manrope Variable"
    />
  );
}
