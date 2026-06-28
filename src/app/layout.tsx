import type { Metadata, Viewport } from "next";
import { Sora, Fira_Code } from "next/font/google";
import "@/styles/globals.css";
import Header from "@/components/nav/Header";
import SideBar from "@/components/nav/Sidebar";
import Footer from "@/components/footer";
import data from "@/data";
import Script from "next/script";

const sora = Sora({
	subsets: ["latin"],
	weight: ["300", "400", "500", "600", "700", "800"],
	variable: "--font-sora",
	display: "swap",
});

const firaCode = Fira_Code({
	subsets: ["latin"],
	weight: ["400", "500", "600"],
	variable: "--font-fira",
	display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://joy-okwudire.vercel.app";
const title = `${data.name} | ${data.profession}`;

export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	title: {
		default: title,
		template: `%s | ${data.name}`,
	},
	description: data.intro,
	keywords: data.keywords,
	authors: [{ name: data.fullName }],
	creator: data.fullName,
	alternates: {
		canonical: "/",
	},
	openGraph: {
		title,
		description: data.intro,
		url: siteUrl,
		siteName: data.fullName,
		locale: "en_US",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title,
		description: data.intro,
		creator: `@${data.username}`,
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-image-preview": "large",
		},
	},
};

export const viewport: Viewport = {
	themeColor: "#030B2E",
};

const personJsonLd = {
	"@context": "https://schema.org",
	"@type": "Person",
	name: data.fullName,
	jobTitle: data.profession,
	email: `mailto:${data.email}`,
	url: siteUrl,
	image: `${siteUrl}${data.image}`,
	address: {
		"@type": "PostalAddress",
		addressLocality: "Gothenburg",
		addressCountry: "Sweden",
	},
	alumniOf: {
		"@type": "CollegeOrUniversity",
		name: "University of Nigeria, Nsukka",
	},
	sameAs: data.links.filter((l) => !l.link.startsWith("mailto:")).map((l) => l.link),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="en" className={`scroll-smooth ${sora.variable} ${firaCode.variable}`}>
			<body>
				{/* Google tag (gtag.js) */}
				<Script strategy="afterInteractive" src="https://www.googletagmanager.com/gtag/js?id=G-HVDXX026ZQ" />
				<Script id="google-analytics" strategy="afterInteractive">
					{`
						window.dataLayer = window.dataLayer || [];
						function gtag(){dataLayer.push(arguments);}
						gtag('js', new Date());
						gtag('config', 'G-HVDXX026ZQ');
					`}
				</Script>
				{/* eslint-disable-next-line @next/next/no-sync-scripts */}
				<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />

				{/* Ambient aurora background */}
				<div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
					<div className="aurora-blob animate-aurora-slow left-[-10%] top-[-5%] h-[34rem] w-[34rem] bg-neon/20" />
					<div className="aurora-blob animate-aurora right-[-12%] top-[20%] h-[30rem] w-[30rem] bg-violet/20" />
					<div className="aurora-blob animate-aurora-slow bottom-[-10%] left-[20%] h-[26rem] w-[26rem] bg-neon/10" />
				</div>

				<Header />
				<SideBar />
				<main id="intro" className="px-6 sm:px-8 md:px-24 w-full max-w-[100vw]">
					<div className="w-full max-w-7xl mx-auto">{children}</div>
				</main>
				<Footer />
			</body>
		</html>
	);
}
