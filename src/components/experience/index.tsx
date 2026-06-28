"use client";

import { Title } from "../common/Title";
import data from "@/data";
import { motion } from "framer-motion";
import { HiOutlineLocationMarker } from "react-icons/hi";
import React from "react";

const card = {
	hidden: { opacity: 0, y: 24 },
	visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export const Experience = () => {
	return (
		<section id="experience">
			<Title title="Work Experience" />

			<div className="relative ml-1 md:ml-3">
				{/* vertical line */}
				<span
					className="absolute left-2 top-2 h-full w-px bg-gradient-to-b from-neon via-violet/60 to-transparent md:left-2.5"
					aria-hidden="true"
				/>

				<div className="space-y-6">
					{data.experience.map((job) => (
						<motion.div
							key={`${job.company}-${job.start}`}
							className="relative pl-9 md:pl-12"
							variants={card}
							initial="hidden"
							whileInView="visible"
							viewport={{ once: true, amount: 0.2 }}
						>
							{/* dot */}
							<span className="absolute left-0 top-2 grid h-5 w-5 place-items-center rounded-full border border-neon bg-bgblue">
								<span className="h-2 w-2 rounded-full bg-neon" />
							</span>

							<article className="glass glass-hover rounded-2xl p-5 md:p-6">
								<div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
									<h3 className="text-lg font-semibold text-text">
										{job.role} <span className="text-neon">· {job.company}</span>
									</h3>
									<span className="font-fira text-xs text-textDark whitespace-nowrap">
										{job.start} to {job.end}
									</span>
								</div>

								<p className="mt-1 flex items-center gap-1 text-xs text-textDark">
									<HiOutlineLocationMarker size={13} />
									{job.location}
								</p>

								<ul className="mt-4 space-y-2">
									{job.points.map((point, i) => (
										<li key={i} className="flex gap-2 text-sm text-textDark">
											<span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" />
											<span>{point}</span>
										</li>
									))}
								</ul>

								<ul className="mt-4 flex flex-wrap gap-2">
									{job.stack.map((tech) => (
										<li key={tech} className="chip">
											{tech}
										</li>
									))}
								</ul>
							</article>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
};
