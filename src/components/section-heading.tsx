interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  id?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: SectionHeadingProps) {
  return (
    <div className="mb-8 max-w-3xl">
      {eyebrow && (
        <p className="mb-2 text-[14px] font-semibold uppercase leading-[20px] tracking-[2.52px] text-[#8b949e]">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="text-[28px] font-normal leading-[34px] tracking-[-0.7px] text-[#ffffff] sm:text-[36px] sm:leading-[40px] sm:tracking-[-0.9px]"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-[16px] font-normal leading-[26px] text-[#bdbdbd]">
          {description}
        </p>
      )}
    </div>
  );
}
