"use client";
import { Title } from "../common/Title";
import data from "@/data";
import { motion } from "framer-motion";
import { HiOutlineAcademicCap } from "react-icons/hi";
import { FiExternalLink } from "react-icons/fi";
import React from "react";

const container = {
	hidden: {},
	visible: { transition: { staggerChildren: 0.1 } },
};

const card = {
	hidden: { opacity: 0, y: 20 },
	visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export const Education = () => {
	return (
		<section id="education">
			<Title title="Education & Certifications" />

			<motion.div
				className="grid grid-cols-1 gap-4 md:grid-cols-2"
				variants={container}
				initial="hidden"
				whileInView="visible"
				viewport={{ once: true, amount: 0.2 }}
			>
				{data.education.map((edu) => {
					const Wrapper = edu.link ? motion.a : motion.div;
					return (
						<Wrapper
							key={edu.title}
							{...(edu.link ? { href: edu.link, target: "_blank", rel: "noreferrer" } : {})}
							className="glass glass-hover group flex items-start gap-4 rounded-2xl p-5"
							variants={card}
						>
							<span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-accent-soft text-neon">
								<HiOutlineAcademicCap size={22} />
							</span>
							<div className="min-w-0">
								<h3 className="flex items-center gap-2 font-semibold text-text">
									{edu.title}
									{edu.link && (
										<FiExternalLink className="text-textDark transition-colors group-hover:text-neon" size={14} />
									)}
								</h3>
								<p className="mt-1 text-sm text-textDark">{edu.organization}</p>
								<p className="mt-2 font-fira text-xs text-neon">{edu.year}</p>
							</div>
						</Wrapper>
					);
				})}
			</motion.div>
		</section>
	);
};
