"use client";
import { LineSvg } from "@/assets/icons";
import { motion } from "framer-motion";
import { FC } from "react";

interface TitleProps {
	title: string;
}

export const Title: FC<TitleProps> = ({ title }) => {
	return (
		<motion.div
			className="mb-10 flex items-center gap-6"
			initial={{ opacity: 0, x: -24 }}
			whileInView={{ opacity: 1, x: 0 }}
			viewport={{ once: true, amount: 0.6 }}
			transition={{ duration: 0.6, ease: "easeOut" }}
		>
			<h2 className="whitespace-nowrap text-2xl md:text-4xl">
				<span className="font-fira text-neon">#</span> <span className="text-text">{title}</span>
			</h2>
			<LineSvg className="relative hidden h-px w-full opacity-40 md:inline-flex" />
		</motion.div>
	);
};
