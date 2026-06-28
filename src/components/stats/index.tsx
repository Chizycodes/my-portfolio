"use client";
import data from "@/data";
import { motion } from "framer-motion";
import React from "react";

const container = {
	hidden: {},
	visible: { transition: { staggerChildren: 0.12 } },
};

const card = {
	hidden: { opacity: 0, y: 20 },
	visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export const Stats = () => {
	return (
		<motion.section
			className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6"
			variants={container}
			initial="hidden"
			whileInView="visible"
			viewport={{ once: true, amount: 0.3 }}
			aria-label="Highlights"
		>
			{data.stats.map((stat) => (
				<motion.div
					key={stat.label}
					className="glass glass-hover rounded-2xl px-5 py-6 text-center"
					variants={card}
				>
					<p className="gradient-text text-3xl font-extrabold md:text-4xl">{stat.value}</p>
					<p className="mt-2 text-xs text-textDark md:text-sm">{stat.label}</p>
				</motion.div>
			))}
		</motion.section>
	);
};
