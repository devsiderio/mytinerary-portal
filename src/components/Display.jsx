import NavItem from "./NavItem";

export default function Display({ options, id }) {
  return (
    <nav
      id={id}
      aria-label="Mobile"
      className="ms-5 absolute top-[70px] left-[10px] z-50 gap-2 flex flex-col bg-white/90 p-2 rounded-xl md:hidden"
    >
      {options.map((each) => (
        <NavItem key={each.title} option={each} />
      ))}
    </nav>
  );
}
