import { Link as Anchor } from "react-router-dom";

interface CardPolaroidProps {
  src: string;
  alt: string;
  text: string;
  id: string;
}

export default function CardPolaroid({
  src,
  alt,
  text,
  id,
}: CardPolaroidProps) {
  return (
    <Anchor
      to={"/city/" + id}
      className="w-3/5 md:w-2/5 flex flex-col items-center p-2 m-1 rounded-lg border border-gray-300 shadow-md bg-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-800"
    >
      <img src={src} alt={alt} className="rounded-lg" />
      <p className="text-2xl mt-1 font-semibold text-indigo-800">{text}</p>
    </Anchor>
  );
}
