import type { ComponentPropsWithoutRef } from "react";

export function PageHeading(props: ComponentPropsWithoutRef<"h1">) {
  return <h1 {...props} />;
}

export function ActionLink({
  className,
  ...props
}: ComponentPropsWithoutRef<"a">) {
  return (
    <a
      {...props}
      className={["ssb-action-link", className].filter(Boolean).join(" ")}
    />
  );
}
