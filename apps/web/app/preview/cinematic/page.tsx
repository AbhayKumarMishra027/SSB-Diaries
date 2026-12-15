import "@fontsource-variable/cormorant-garamond/wght.css";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/inter/wght.css";
import { notFound } from "next/navigation";
import { CinematicLanding } from "@/features/landing/cinematic-landing";

export default function CinematicPreview() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <CinematicLanding />;
}
