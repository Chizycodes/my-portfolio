"use client";
import React from "react";
import Image from "next/image";
import { FiGithub } from "react-icons/fi";
import { FaExternalLinkAlt } from "react-icons/fa";

type Project = {
	id: number;
	title: string;
	img: string;
	about: string;
	tags: string[];
	role?: string;
	links: { live?: string; github?: string };
};

function ProjectCard({ project }: { project: Project }) {
	const primaryLink = project.links.live || project.links.github;

	return (
		<article className="glass glass-hover group flex h-full flex-col overflow-hidden rounded-2xl">
			<a href={primaryLink} target="_blank" rel="noreferrer" className="relative block overflow-hidden">
				<Image
					width={600}
					height={400}
					sizes="(max-width: 768px) 100vw, 33vw"
					className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
					src={project.img}
					alt={project.title}
				/>
				<span className="absolute inset-0 bg-gradient-to-t from-bgblue/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
			</a>

			<div className="flex flex-1 flex-col p-5">
				<div className="flex items-start justify-between gap-2">
					<a href={primaryLink} target="_blank" rel="noreferrer">
						<h3 className="text-lg font-bold text-text transition-colors group-hover:text-neon">{project.title}</h3>
						{project.role && <p className="font-fira text-xs text-textDark">{project.role}</p>}
					</a>
					<div className="flex items-center gap-3 text-neon">
						{project.links.live && (
							<a href={project.links.live} target="_blank" rel="noreferrer" aria-label={`${project.title} live site`}>
								<FaExternalLinkAlt size={15} />
							</a>
						)}
						{project.links.github && (
							<a href={project.links.github} target="_blank" rel="noreferrer" aria-label={`${project.title} source code`}>
								<FiGithub size={17} />
							</a>
						)}
					</div>
				</div>

				<p className="mt-3 text-sm text-textDark">{project.about}</p>

				<ul className="mt-4 flex flex-wrap gap-2 pt-1">
					{project.tags.map((tag) => (
						<li key={tag} className="chip">
							{tag}
						</li>
					))}
				</ul>
			</div>
		</article>
	);
}

export default ProjectCard;
