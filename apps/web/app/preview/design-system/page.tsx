import "@fontsource-variable/cormorant-garamond/wght.css";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/inter/wght.css";
import "@ssb-diaries/ui/foundation.css";
import { notFound } from "next/navigation";
import { DesignSystem } from "@/features/design-system/design-system";

export default function DesignSystemPreview() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <DesignSystem />;
}
