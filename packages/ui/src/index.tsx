import type { ComponentPropsWithoutRef } from "react";

export function PageHeading(props: ComponentPropsWithoutRef<"h1">) {
  return <h1 {...props} />;
}
