import React from "react";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

interface FeatureItem {
  title: string;
  description: string;
}

interface FeatureSectionProps {
  title: string;
  description: string;
  items: FeatureItem[];
  imageSrc: string;
  imageAlt: string;
  imageRight?: boolean;
  imagePadded?: boolean;
  imageStyle?: React.CSSProperties;
  imageNoBg?: boolean;
}

export default function FeatureSection({
  title,
  description,
  items,
  imageSrc,
  imageAlt,
  imageRight = true,
  imagePadded = false,
  imageStyle,
  imageNoBg = false,
}: FeatureSectionProps) {
  const imageEl = (
    <div
      className={`rounded-2xl overflow-hidden ${
        imageNoBg ? "" : "ambient-shadow border border-slate-100 bg-white"
      } ${imagePadded ? "p-8 flex items-center justify-center" : ""}`}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        width={700}
        height={500}
        className="w-full h-auto object-cover"
        style={imageStyle}
      />
    </div>
  );

  const contentEl = (
    <div className="space-y-6 md:space-y-8">
      <h3 className="font-headline text-2xl md:text-3xl text-on-surface font-semibold text-center md:text-left">
        {title}
      </h3>
      <p className="text-on-surface-variant leading-relaxed text-base md:text-lg text-center md:text-left">
        {description}
      </p>
      <ul className="space-y-4 md:space-y-6">
        {items.map((item) => (
          <li key={item.title} className="flex items-start gap-3 md:gap-4">
            <CheckCircle2
              size={24}
              className="flex-shrink-0 mt-0.5"
              style={{ color: "#00A2BA" }}
              strokeWidth={1.25}
            />
            <div>
              <span className="text-on-surface font-semibold">{item.title}: </span>
              <span className="text-on-surface-variant">{item.description}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 items-center">
      {/* Image always on top on mobile; desktop respects imageRight */}
      <div className={imageRight ? "order-1 md:order-2" : "order-1 md:order-1"}>
        {imageEl}
      </div>
      <div className={imageRight ? "order-2 md:order-1" : "order-2 md:order-2"}>
        {contentEl}
      </div>
    </div>
  );
}
