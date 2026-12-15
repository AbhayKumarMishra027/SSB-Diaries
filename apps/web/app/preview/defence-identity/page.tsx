import "@fontsource-variable/cormorant-garamond/wght.css";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/inter/wght.css";
import { notFound } from "next/navigation";
import { DefenceIdentity } from "@/features/defence-identity/defence-identity";

export default function DefenceIdentityPreview() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <DefenceIdentity />;
}
