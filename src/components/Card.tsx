import * as React from "react";
import { cx } from "../utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  raised?: boolean;
  interactive?: boolean;
}
export function Card({ raised, interactive, className, ...rest }: CardProps) {
  return <div className={cx("cui-card", raised && "cui-card--raised", interactive && "cui-card--interactive", className)} {...rest} />;
}
export function CardHeader({ title, subtitle, action, className, children, ...rest }:
  { title?: React.ReactNode; subtitle?: React.ReactNode; action?: React.ReactNode } & Omit<React.HTMLAttributes<HTMLDivElement>, "title">) {
  return (
    <div className={cx("cui-card__header", className)} {...rest}>
      <div>
        {title && <div className="cui-card__title">{title}</div>}
        {subtitle && <div className="cui-card__subtitle">{subtitle}</div>}
        {children}
      </div>
      {action}
    </div>
  );
}
export function CardBody({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("cui-card__body", className)} {...rest} />;
}
export function CardFooter({ className, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("cui-card__footer", className)} {...rest} />;
}
