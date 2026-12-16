import Image from "next/image";

type Props = { src: string; alt: string; className: string; logo?: boolean; eager?: boolean; "aria-hidden"?: "true" };

export default function PageImage({ src, logo, eager, alt, ...props }: Props) {
  return (
    <Image
      alt={alt}
      {...props}
      src={src}
      width={logo ? 40 : 1440}
      height={logo ? 40 : 900}
      sizes={logo ? "40px" : "100vw"}
      loading={eager ? "eager" : "lazy"}
      unoptimized={!src.startsWith("/images/")}
    />
  );
}
