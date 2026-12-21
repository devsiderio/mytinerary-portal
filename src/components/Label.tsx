import NavItem from "./NavItem";
import type { NavOption } from "../types/ui";

interface LabelProps {
  options: NavOption[];
}

export default function Label({ options }: LabelProps) {
  return (
    <nav aria-label="Main" className="hidden md:flex ms-5 gap-2 rounded-xl">
      {options.map((each) => (
        <NavItem key={each.title} option={each} />
      ))}
    </nav>
  );
}
