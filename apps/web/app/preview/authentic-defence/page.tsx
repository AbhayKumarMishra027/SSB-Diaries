import "@fontsource-variable/cormorant-garamond/wght.css";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/inter/wght.css";
import { notFound } from "next/navigation";
import { AuthenticDefence } from "@/features/authentic-defence/authentic-defence";

export default function AuthenticDefencePreview() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <AuthenticDefence />;
}
