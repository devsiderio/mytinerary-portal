import { Link as Anchor } from "react-router-dom";

interface CardCityProps {
  src: string;
  alt: string;
  text: string;
  id: string;
}

function CardCity({ src, alt, text, id }: CardCityProps) {
  return (
    <Anchor
      to={"/city/" + id}
      className="transition-transform transform hover:-translate-y-1 w-5/5 md:w-2/5 lg:w-1/4 xl:w-1/5 flex flex-col items-center p-2 m-1 rounded-lg border border-gray-300 shadow-md bg-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-800"
    >
      <img src={src} alt={alt} className="rounded-lg" loading="lazy" />
      <p className="text-2xl mt-1 font-semibold text-indigo-800">{text}</p>
    </Anchor>
  );
}

export default CardCity;
