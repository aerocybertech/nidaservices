import type { Metadata } from "next";

const siteName = "NIDA CS UK";
const siteUrl = "https://nidaservices.org.uk";

export function socialMetadata({
  title,
  description,
  path,
  image = "/og.jpg",
  imageAlt = "NIDA Community Services UK",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}): Pick<Metadata, "openGraph" | "twitter"> {
  const url = path === "/" ? `${siteUrl}/` : `${siteUrl}${path}`;

  return {
    openGraph: {
      title,
      description,
      url,
      siteName,
      locale: "en_GB",
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
