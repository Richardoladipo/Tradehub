import React from "react";
import Image from "next/image";

export type IconItem = {
  src: string;
  alt: string;
  onClick?: () => void;
};

export interface ProductCardProps {
  avatar: string;       // e.g. "/image/sample.png" or "/images/sample.png"
  title: string;
  description?: string;
  image: string;        // e.g. "/image/HP G6 ELITEBOOK.png"
  icons?: IconItem[];
  reverse?: boolean;
  size?: "small" | "medium" | "large";
}

const sizeMap = {
  small: {
    containerClass: "w-full md:w-[420px] max-w-[420px]",
    imgHeightClass: "h-[160px] md:h-[180px]",
  },
  medium: {
    containerClass: "w-full md:w-[680px] max-w-[680px]",
    imgHeightClass: "h-[220px] md:h-[280px]",
  },
  large: {
    containerClass: "w-full md:w-[900px] max-w-[900px]",
    imgHeightClass: "h-[300px] md:h-[380px]",
  },
} as const;

const ProductCard: React.FC<ProductCardProps> = ({
  avatar,
  title,
  description,
  image,
  icons = [],
  reverse = false,
  size = "medium",
}) => {
  const { containerClass, imgHeightClass } = sizeMap[size];
  const rowReverse = reverse ? "md:flex-row-reverse" : "md:flex-row";

  return (
    <article className="mx-auto border-b border-gray-200 py-6 px-4 pt-30">
      <div className="flex items-center gap-3">
        <header className= "pt-[-8]">
        <div className="w-11 h-11 rounded-full overflow-hidden bg-yellow-300 p-1 shrink-0">
          <Image
            src={encodeURI(avatar)}
            alt={`${title} avatar`}
            width={44}
            height={44}
            className="w-full h-full bg-yellow-400"
          />
        </div>

        
      </header>

      {/* Body */}
      <div>
        <div className="">
          <h3 className="text-xs font-bold text-black uppercase tracking-wider">{title}</h3>
          {description && (
            <p className="text-sm text-black mt-1 max-w-xl leading-tight">
              {description}
            </p>
          )}
        </div>
        <div className={`flex flex-col items-center gap-4 ${rowReverse} md:items-center pt-6`}>
        {/* Media container: fixed height + max width so it doesn't expand */}
        <div
          className={`${containerClass} shrink-0 ${imgHeightClass} overflow-hidden rounded-lg`}
          data-testid="media-container"
        >
          <Image
            src={encodeURI(image)}
            alt={title}
            width={400}
            height={300}
            className=" object-cover"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-6 justify-center md:flex-col md:justify-start md:items-start md:w-1/3">
          <div className="flex items-center gap-6 justify-center md:flex-col">
            {icons.map((icon, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={icon.alt}
                onClick={icon.onClick}
                className="p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              >
                <Image
                  src={encodeURI(icon.src)}
                  alt={icon.alt}
                  width={20}
                  height={20}
                  className="w-5 h-5 object-contain"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
      </div>
      
      </div>
      {/* Header */}
      
    </article>
  );
};

export default ProductCard;