"use client";

import { Title } from "../common/Title";
import data from "@/data";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

const paragraph = {
	hidden: { opacity: 0, y: 20 },
	visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export const About = () => {
	return (
		<section id="about">
			<Title title="About me" />

			<div className="flex flex-col items-center gap-10 md:flex-row md:items-start md:gap-16">
				{/* IMAGE + BADGE */}
				<motion.div
					className="w-full max-w-[22rem] shrink-0"
					initial={{ opacity: 0, y: 40 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6, ease: "easeOut" }}
					viewport={{ once: true, amount: 0.3 }}
				>
					<div className="relative overflow-hidden rounded-2xl border border-stroke bg-gradient-accent-soft shadow-glow">
						<Image
							src="/bg-image.avif"
							alt=""
							aria-hidden="true"
							fill
							sizes="22rem"
							className="object-cover opacity-25"
						/>
						<Image
							src={data.image}
							alt={data.name}
							width={643}
							height={900}
							sizes="(max-width: 768px) 90vw, 22rem"
							priority
							className="relative mx-auto h-[26rem] w-full object-cover object-top"
						/>
					</div>

					{data.badges?.length > 0 && (
						<motion.div
							className="mt-6 flex flex-wrap gap-4"
							initial="hidden"
							whileInView="visible"
							viewport={{ once: true }}
							variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
						>
							{data.badges.map((badge) => (
								<motion.a
									key={badge.name}
									href={badge.link}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={badge.name}
									variants={{ hidden: { opacity: 0, scale: 0.9 }, visible: { opacity: 1, scale: 1 } }}
									transition={{ duration: 0.4 }}
									className="transition-transform duration-200 hover:scale-105"
								>
									<Image src={badge.image} alt={badge.name} width={96} height={96} className="rounded-lg" />
								</motion.a>
							))}
						</motion.div>
					)}
				</motion.div>

				{/* TEXT */}
				<motion.div
					className="w-full"
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, amount: 0.1 }}
					variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
				>
					{data.about.map((text, index) => (
						<motion.p key={index} className="mb-4 max-w-3xl text-base leading-relaxed text-textDark" variants={paragraph}>
							{text}
						</motion.p>
					))}
				</motion.div>
			</div>
		</section>
	);
};
