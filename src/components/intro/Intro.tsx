"use client";
import data from "@/data";
import { motion } from "framer-motion";
import Link from "next/link";
import React from "react";

const container = {
	hidden: {},
	visible: {
		transition: {
			staggerChildren: 0.12,
			delayChildren: 0.1,
		},
	},
};

const item = {
	hidden: { opacity: 0, y: 24 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.6, ease: "easeOut" },
	},
};

const terminalLines = [
	{ indent: 0, content: [{ t: "const", c: "text-violet" }, { t: " engineer ", c: "text-text" }, { t: "= {", c: "text-textDark" }] },
	{ indent: 1, content: [{ t: "name", c: "text-neon" }, { t: ": ", c: "text-textDark" }, { t: `"${data.name}"`, c: "text-text" }, { t: ",", c: "text-textDark" }] },
	{ indent: 1, content: [{ t: "role", c: "text-neon" }, { t: ": ", c: "text-textDark" }, { t: `"${data.profession}"`, c: "text-text" }, { t: ",", c: "text-textDark" }] },
	{ indent: 1, content: [{ t: "location", c: "text-neon" }, { t: ": ", c: "text-textDark" }, { t: `"${data.location}"`, c: "text-text" }, { t: ",", c: "text-textDark" }] },
	{ indent: 1, content: [{ t: "stack", c: "text-neon" }, { t: ": ", c: "text-textDark" }, { t: `["React", "TypeScript", "Node.js", "Java"]`, c: "text-text" }, { t: ",", c: "text-textDark" }] },
	{ indent: 1, content: [{ t: "openToWork", c: "text-neon" }, { t: ": ", c: "text-textDark" }, { t: "true", c: "text-violet" }, { t: ",", c: "text-textDark" }] },
	{ indent: 0, content: [{ t: "};", c: "text-textDark" }] },
];

export const Intro = () => {
	return (
		<section className="min-h-[88vh] flex items-center pt-24 md:pt-0">
			<div className="w-full grid grid-cols-1 md:grid-cols-2 items-center gap-10 lg:gap-16">
				{/* TEXT SECTION */}
				<motion.div className="space-y-4 md:space-y-6" variants={container} initial="hidden" animate="visible">
					<motion.p className="text-base md:text-lg text-neon font-fira" variants={item}>
						Hi, my name is
					</motion.p>

					<motion.h1 className="text-4xl font-extrabold text-text md:text-6xl tracking-tight" variants={item}>
						{data.name}
					</motion.h1>

					<motion.h2 className="text-2xl md:text-5xl font-bold" variants={item}>
						<span className="gradient-text">{data.profession}</span>
					</motion.h2>

					<motion.p className="max-w-xl text-textDark text-base md:text-lg leading-relaxed" variants={item}>
						{data.intro}
					</motion.p>

					<motion.div className="flex flex-wrap gap-4 pt-4" variants={item}>
						<Link href="/#projects">
							<button className="rounded-lg bg-gradient-accent px-6 py-3 font-medium text-darkerBlue shadow-glow transition-transform duration-200 hover:-translate-y-0.5">
								View my work
							</button>
						</Link>

						<Link href={data.resumeUrl} target="_blank">
							<button className="rounded-lg border-2 border-neon px-6 py-3 font-medium text-neon transition-colors duration-200 hover:bg-neon/10">
								My Resume
							</button>
						</Link>
					</motion.div>
				</motion.div>

				{/* TERMINAL MOTIF */}
				<motion.div
					className="w-full"
					initial={{ opacity: 0, y: 30, scale: 0.98 }}
					animate={{ opacity: 1, y: 0, scale: 1 }}
					transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
				>
					<div className="glass rounded-2xl shadow-glow-violet overflow-hidden">
						{/* title bar */}
						<div className="flex items-center gap-2 border-b border-stroke px-4 py-3">
							<span className="h-3 w-3 rounded-full bg-[#FF5F56]" />
							<span className="h-3 w-3 rounded-full bg-[#FFBD2E]" />
							<span className="h-3 w-3 rounded-full bg-[#27C93F]" />
							<span className="ml-3 font-fira text-xs text-textDark">engineer.ts</span>
						</div>

						{/* code body */}
						<div className="font-fira text-sm md:text-[15px] leading-7 px-4 sm:px-6 py-5 overflow-x-auto">
							{terminalLines.map((line, i) => (
								<motion.div
									key={i}
									className="flex whitespace-pre"
									initial={{ opacity: 0, x: -8 }}
									animate={{ opacity: 1, x: 0 }}
									transition={{ duration: 0.35, delay: 0.5 + i * 0.18 }}
								>
									<span className="select-none w-7 shrink-0 text-textDark/40">{i + 1}</span>
									<span style={{ paddingLeft: `${line.indent * 1.25}rem` }}>
										{line.content.map((seg, j) => (
											<span key={j} className={seg.c}>
												{seg.t}
											</span>
										))}
									</span>
								</motion.div>
							))}
							<motion.div
								className="flex whitespace-pre"
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{ delay: 0.5 + terminalLines.length * 0.18 }}
							>
								<span className="select-none w-7 shrink-0 text-textDark/40">{terminalLines.length + 1}</span>
								<span className="text-neon">
									{"> "}
									<span className="inline-block w-2 h-4 align-middle bg-neon animate-blink" />
								</span>
							</motion.div>
						</div>
					</div>
				</motion.div>
			</div>
		</section>
	);
};
