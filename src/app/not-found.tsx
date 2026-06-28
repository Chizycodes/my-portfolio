import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
	return (
		<div className="flex min-h-[70vh] flex-col items-center justify-center pt-24 text-center">
			<Image alt="" height={300} width={500} src="/404.png" className="h-auto w-[clamp(220px,60vw,460px)]" />

			<h2 className="mt-6 text-3xl font-semibold">
				Lost in the <span className="gradient-text">void</span>?
			</h2>
			<p className="mt-3 text-textDark">
				The page you&apos;re looking for doesn&apos;t exist. <br />
				Let&apos;s get you back on track.
			</p>

			<Link href="/" className="mt-6">
				<span className="rounded-lg bg-gradient-accent px-6 py-3 font-medium text-darkerBlue shadow-glow transition-transform duration-200 hover:-translate-y-0.5">
					Back to home
				</span>
			</Link>
		</div>
	);
}
