"use client";
import React from "react";
import data from "@/data";
import ContactButtons from "./ContactButtons";
import { motion } from "framer-motion";

const containerVariants = {
	hidden: {},
	visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
	hidden: { opacity: 0, y: 20 },
	visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Contact = () => {
	return (
		<section id="contact" className="scroll-mt-24">
			<motion.div
				className="glass mx-auto flex max-w-3xl flex-col items-center rounded-3xl px-6 py-12 text-center md:px-12"
				initial={{ opacity: 0, y: 30 }}
				whileInView={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6 }}
				viewport={{ once: true, amount: 0.2 }}
			>
				<span className="inline-flex items-center gap-2 rounded-full border border-stroke bg-darkerBlue/50 px-4 py-1.5 text-xs text-neon">
					<span className="h-2 w-2 animate-pulse rounded-full bg-neon" />
					Open to opportunities
				</span>

				<h2 className="mt-6 text-3xl font-bold md:text-5xl">
					Let&apos;s <span className="gradient-text">build</span> something
				</h2>

				<p className="mt-4 max-w-xl text-textDark">
					Based in {data.location} and working with teams everywhere. Whether you have a role, a project, or just want
					to talk tech, my inbox is always open.
				</p>

				<a
					href={`mailto:${data.email}`}
					className="mt-6 font-fira text-lg text-neon transition-colors hover:text-violet"
				>
					{data.email}
				</a>

				<motion.div
					className="mt-8 flex flex-wrap items-center justify-center gap-4"
					variants={containerVariants}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true, amount: 0.2 }}
				>
					{data.links.map(({ icon, link, name }) => (
						<motion.div key={name} variants={itemVariants}>
							<ContactButtons icon={icon} link={link} name={name} />
						</motion.div>
					))}
				</motion.div>
			</motion.div>
		</section>
	);
};

export default Contact;
