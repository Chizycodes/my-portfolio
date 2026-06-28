"use client";
import React from "react";
import data from "@/data";
import { usePathname } from "next/navigation";
import ProjectCard from "./ProjectCard";
import Link from "next/link";
import { motion } from "framer-motion";

const containerVariants = {
	hidden: {},
	visible: {
		transition: {
			staggerChildren: 0.2,
		},
	},
};

const cardVariants = {
	hidden: { opacity: 0, y: 25 },
	visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function Projects() {
	const pathname = usePathname();
	const projectsList = data?.projects;

	const showAllProjects = pathname === "/projects";

	return (
		<div>
			<motion.div
				className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 items-stretch"
				variants={containerVariants}
				initial="hidden"
				whileInView="visible"
				viewport={{ once: true }}
			>
				{projectsList?.slice(0, showAllProjects ? undefined : 3).map((item) => {
					return (
						<motion.div key={item.id} variants={cardVariants} className="h-full">
							<ProjectCard project={item} />
						</motion.div>
					);
				})}
			</motion.div>

			{projectsList.length > 3 && !showAllProjects && (
				<motion.div animate={{ opacity: 1 }} initial={{ opacity: 0 }} transition={{ duration: 1 }} className="mt-10 flex justify-center">
					<Link href="/projects">
						<div className="cursor-pointer whitespace-nowrap rounded-full border border-neon px-8 py-3 text-center text-neon transition-colors duration-200 hover:bg-neon/10">
							View all projects
						</div>
					</Link>
				</motion.div>
			)}
		</div>
	);
}

export default Projects;
