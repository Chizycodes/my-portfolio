import type { MetadataRoute } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://joyokwudire.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
	const lastModified = new Date();
	return [
		{
			url: siteUrl,
			lastModified,
			changeFrequency: "monthly",
			priority: 1,
		},
		{
			url: `${siteUrl}/projects`,
			lastModified,
			changeFrequency: "monthly",
			priority: 0.8,
		},
	];
}
