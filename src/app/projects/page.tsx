import Heading from "@/components/projects/Heading";
import ProjectComp from "@/components/projects/Projects";
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
	title: "Projects",
	description: "A selection of web and mobile applications built by Joy Okwudire.",
};

const Projects = () => {
	return (
		<div className="pt-28 pb-16">
			<Link
				href="/#projects"
				className="inline-flex items-center gap-2 font-fira text-sm text-textDark transition-colors hover:text-neon"
			>
				<FiArrowLeft /> Back home
			</Link>
			<Heading />
			<ProjectComp />
		</div>
	);
};

export default Projects;
