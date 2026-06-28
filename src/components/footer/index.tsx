import data from "@/data";
import Link from "next/link";
import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { IconType } from "react-icons";
import React from "react";

const iconMap: Record<string, IconType> = {
	GitHub: FiGithub,
	LinkedIn: FiLinkedin,
	"Mail me": FiMail,
};

const Footer = () => {
	return (
		<footer className="mt-16 border-t border-stroke px-6 sm:px-8 md:px-24">
			<div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 py-10 md:flex-row">
				<div className="text-center md:text-left">
					<Link href="/#intro" className="gradient-text text-2xl font-bold">
						J.O
					</Link>
					<p className="mt-1 text-sm text-textDark">
						{data.profession} based in {data.location}.
					</p>
				</div>

				<div className="flex items-center gap-4">
					{data.links.map(({ name, link }) => {
						const Icon = iconMap[name] ?? FiMail;
						return (
							<a
								key={name}
								href={link}
								target="_blank"
								rel="noreferrer"
								aria-label={name}
								className="grid h-10 w-10 place-items-center rounded-full border border-stroke text-textDark transition-all duration-200 hover:border-neon hover:text-neon"
							>
								<Icon size={18} />
							</a>
						);
					})}
				</div>
			</div>

			<div className="mx-auto w-full max-w-7xl border-t border-stroke py-6 text-center text-xs text-textDark">
				<p>
					© {new Date().getFullYear()} {data.fullName}. Built with Next.js and Tailwind CSS.
				</p>
			</div>
		</footer>
	);
};

export default Footer;
