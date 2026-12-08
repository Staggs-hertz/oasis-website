import { assets } from "../assets/assets";

type SectionHeaderProps = {
  title: string;
  heading: string;
  description: string;
  align?: "left" | "center";
  color?: "black" | "white";
  shade?: 400 | 500;
};

const SectionHeader = ({
  title,
  heading,
  description,
  align = "center",
  color = "black",
  shade = 500,
}: SectionHeaderProps) => {
  return (
    <div
      className={`flex flex-col space-y-3 items-${align} w-11/12 md:w-[50%] mx-auto text-${align}`}
    >
      <div className="flex gap-3">
        <img src={assets.logo_symbol} className="size-5" />
        <p className={`text-gray-${shade}`}>{title}</p>
      </div>
      <h1 className={`text-3xl md:text-5xl font-semibold mb-5 text-${color}`}>
        {heading}
      </h1>
      <p className={`text-gray-${shade} max-md:text-sm`}>{description}</p>
    </div>
  );
};

export default SectionHeader;
