"use client";

import NavOption from "./NavOption";
import { useEffect, useState } from "react";
import { navOptions } from "./nav-utils";
import data from "@/data";
import Link from "next/link";

const Header = () => {
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const listener = () => setScrolled(window.scrollY > 40);
		listener();
		window.addEventListener("scroll", listener, { passive: true });
		return () => window.removeEventListener("scroll", listener);
	}, []);

	return (
		<nav
			className={`fixed top-0 z-30 w-full max-w-[100vw] px-6 sm:px-8 md:px-24 transition-all duration-300 ${
				scrolled ? "border-b border-stroke bg-bgblue/70 py-3 backdrop-blur-xl" : "border-b border-transparent py-5"
			}`}
		>
			<div className="mx-auto flex w-full max-w-7xl items-center justify-between">
				<Link href="/#intro" aria-label="Home">
					<span className="gradient-text font-sora text-2xl font-bold md:text-3xl">J.O</span>
				</Link>

				<div className="flex items-center gap-6">
					<ol className="hidden items-center gap-6 md:flex lg:gap-8">
						{navOptions.map((item, i) => (
							<NavOption item={item} key={i} />
						))}
					</ol>

					<Link href={data.resumeUrl} target="_blank" className="hidden md:inline-flex">
						<span className="rounded-lg border border-neon px-4 py-2 text-sm text-neon transition-colors duration-200 hover:bg-neon/10">
							Resume
						</span>
					</Link>
				</div>
			</div>
		</nav>
	);
};

export default Header;
