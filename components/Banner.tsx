import Image from "next/image";

export function Banner({ title, image, tone, children }: { title: string; image: string; tone?: "deep"; children?: React.ReactNode }) {
  return (
    <section className={tone ? "banner banner-deep" : "banner"}>
      <Image src={image} alt="" fill priority sizes="100vw" className="banner-img" />
      <div className="banner-copy">
        {children ?? <h1 className="banner-title">{title}</h1>}
      </div>
    </section>
  );
}
