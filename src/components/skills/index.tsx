"use client";
import { Title } from "../common/Title";
import data from "@/data";
import { motion } from "framer-motion";
import React from "react";
import { IconType } from "react-icons";
import {
	SiJavascript,
	SiTypescript,
	SiPython,
	SiHtml5,
	SiCss3,
	SiReact,
	SiNextdotjs,
	SiVuedotjs,
	SiAngular,
	SiTailwindcss,
	SiMui,
	SiReactquery,
	SiNodedotjs,
	SiExpress,
	SiNestjs,
	SiSpringboot,
	SiPostgresql,
	SiMysql,
	SiMongodb,
	SiGraphql,
	SiDocker,
	SiGithubactions,
	SiJest,
	SiCypress,
} from "react-icons/si";
import { FaJava, FaAws, FaDatabase } from "react-icons/fa";

const iconMap: Record<string, IconType> = {
	SiJavascript,
	SiTypescript,
	SiPython,
	SiHtml5,
	SiCss3,
	SiReact,
	SiNextdotjs,
	SiVuedotjs,
	SiAngular,
	SiTailwindcss,
	SiMui,
	SiReactquery,
	SiNodedotjs,
	SiExpress,
	SiNestjs,
	SiSpringboot,
	SiPostgresql,
	SiMysql,
	SiMongodb,
	SiGraphql,
	SiDocker,
	SiGithubactions,
	SiJest,
	SiCypress,
	FaJava,
	FaAws,
	FaDatabase,
};

const container = {
	hidden: {},
	visible: { transition: { staggerChildren: 0.06 } },
};

const chip = {
	hidden: { opacity: 0, y: 12 },
	visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
};

export const Skills = () => {
	return (
		<section id="skills">
			<Title title="Skills" />

			<div className="grid grid-cols-1 gap-5 md:grid-cols-2">
				{data.skills.map((group) => (
					<motion.div
						key={group.category}
						className="glass rounded-2xl p-5 md:p-6"
						initial={{ opacity: 0, y: 20 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.2 }}
						transition={{ duration: 0.5, ease: "easeOut" }}
					>
						<h3 className="mb-4 font-fira text-sm uppercase tracking-wider text-neon">{group.category}</h3>

						<motion.ul
							className="flex flex-wrap gap-2.5"
							variants={container}
							initial="hidden"
							whileInView="visible"
							viewport={{ once: true }}
						>
							{group.items.map((item) => {
								const Icon = item.icon ? iconMap[item.icon] : undefined;
								return (
									<motion.li
										key={item.name}
										variants={chip}
										className="flex items-center gap-2 rounded-lg border border-stroke bg-darkerBlue/50 px-3 py-2 text-sm text-text transition-all duration-200 hover:border-neon/60 hover:text-neon"
									>
										{Icon ? (
											<Icon className="text-base text-textDark transition-colors group-hover:text-neon" />
										) : (
											<span className="h-1.5 w-1.5 rounded-full bg-violet" />
										)}
										{item.name}
									</motion.li>
								);
							})}
						</motion.ul>
					</motion.div>
				))}
			</div>
		</section>
	);
};
