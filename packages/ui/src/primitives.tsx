import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: "primary" | "secondary" | "quiet";
};

export function Button({
  variant = "primary",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      data-variant={variant}
      className={`ssb-button ${className ?? ""}`}
    />
  );
}

export function IconButton({
  label,
  children,
  ...props
}: Omit<ButtonProps, "children" | "aria-label"> & {
  label: string;
  children: ReactNode;
}) {
  return (
    <Button
      {...props}
      aria-label={label}
      className={`ssb-icon-button ${props.className ?? ""}`}
    >
      <span aria-hidden="true">{children}</span>
    </Button>
  );
}

export function Input(
  props: Omit<ComponentPropsWithoutRef<"input">, "className">,
) {
  return <input {...props} className="ssb-input" />;
}

export function Textarea(
  props: Omit<ComponentPropsWithoutRef<"textarea">, "className">,
) {
  return <textarea {...props} className="ssb-input" />;
}

export function Select(
  props: Omit<ComponentPropsWithoutRef<"select">, "className">,
) {
  return <select {...props} className="ssb-input" />;
}

export function Field({
  id,
  label,
  note,
  error,
  children,
}: {
  id: string;
  label: string;
  note?: string;
  error?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="ssb-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {note && (
        <small id={`${id}-note`} data-error={error || undefined}>
          {note}
        </small>
      )}
    </div>
  );
}

export function Choice({
  children,
  type,
  ...props
}: Omit<
  ComponentPropsWithoutRef<"input">,
  "type" | "children" | "className"
> & { type: "checkbox" | "radio"; children: ReactNode }) {
  return (
    <label className="ssb-choice">
      <input {...props} type={type} />
      {children}
    </label>
  );
}

export function Avatar({
  initials,
  label,
}: {
  initials: string;
  label?: string;
}) {
  return label ? (
    <span className="ssb-avatar" role="img" aria-label={label}>
      {initials}
    </span>
  ) : (
    <span className="ssb-avatar" aria-hidden="true">
      {initials}
    </span>
  );
}

export function Badge({
  service,
  children,
}: {
  service?: "army" | "air" | "navy";
  children: ReactNode;
}) {
  return (
    <span className="ssb-badge" data-service={service}>
      {children}
    </span>
  );
}

export function Feedback({
  tone = "info",
  title,
  children,
  announce = false,
}: {
  tone?: "info" | "success" | "warning" | "error";
  title: string;
  children: ReactNode;
  announce?: boolean;
}) {
  return (
    <div
      className="ssb-feedback"
      data-tone={tone}
      role={announce ? (tone === "error" ? "alert" : "status") : undefined}
    >
      <strong>{title}</strong>
      <div>{children}</div>
    </div>
  );
}

export function EmptyState({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="ssb-empty">
      <strong>{title}</strong>
      {children}
    </div>
  );
}

export function Skeleton({ width = "100%" }: { width?: string }) {
  return <span className="ssb-skeleton" aria-hidden="true" style={{ width }} />;
}

export function Container({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return <div {...props} className={`ssb-container ${className ?? ""}`} />;
}

export function Panel({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return <div {...props} className={`ssb-panel ${className ?? ""}`} />;
}
