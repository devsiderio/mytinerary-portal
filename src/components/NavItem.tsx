import { Link as Anchor } from "react-router-dom";
import type { NavOption } from "../types/ui";

interface NavItemProps {
  option: NavOption;
}

export default function NavItem({ option }: NavItemProps) {
  const { to, title, icon, backgroundColor, color, onClick } = option;
  const className =
    "text-xl text-white font-semibold rounded-xl flex justify-center items-center mx-1 py-1 px-3 border border-gray-300 shadow-md cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
  const style = {
    backgroundColor: backgroundColor ?? "#3730a3",
    color: color ?? "#ffffff",
  };

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={className} style={style}>
        {icon}
        {title}
      </button>
    );
  }

  return (
    <Anchor to={to ?? "/"} className={className} style={style}>
      {icon}
      {title}
    </Anchor>
  );
}
