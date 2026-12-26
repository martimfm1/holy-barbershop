import type { MetadataRoute } from "next";

const SITE_URL = "https://holybarberaveiro.pt";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
      images: [
        `${SITE_URL}/images/barbearia/barbearia-principal.jpg`,
        `${SITE_URL}/images/gleison/gleison.jpg`,
        `${SITE_URL}/images/trabalhos/trabalho01.jpg`,
        `${SITE_URL}/images/trabalhos/trabalho-02.jpg`,
        `${SITE_URL}/images/trabalhos/trabalho-03.jpg`,
        `${SITE_URL}/images/trabalhos/trabalho-05.jpg`,
        `${SITE_URL}/images/trabalhos/trabalho-06.jpg`,
      ],
    },
  ];
}
