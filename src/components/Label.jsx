import NavItem from "./NavItem";

export default function Label({ options }) {
  return (
    <nav aria-label="Main" className="hidden md:flex ms-5 gap-2 rounded-xl">
      {options.map((each) => (
        <NavItem key={each.title} option={each} />
      ))}
    </nav>
  );
}
