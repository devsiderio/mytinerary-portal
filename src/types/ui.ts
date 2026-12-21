import type { ReactNode } from "react";

export interface NavOption {
  title: string;
  icon?: ReactNode;
  backgroundColor?: string;
  color?: string;
  to?: string;
  onClick?: () => void;
}
