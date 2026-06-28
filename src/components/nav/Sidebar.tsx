"use client";
import NavOption from "./NavOption";
import { navOptions } from "./nav-utils";
import data from "@/data";
import Link from "next/link";
import { useState } from "react";
import { FiMenu } from "react-icons/fi";
import { IoIosClose } from "react-icons/io";

const SideBar = () => {
	const [showSidebar, setShowSidebar] = useState(false);
	const close = () => setShowSidebar(false);

	return (
		<>
			{!showSidebar && (
				<button
					className="fixed right-6 top-6 z-40 grid place-items-center md:hidden"
					onClick={() => setShowSidebar(true)}
					aria-label="Open menu"
				>
					<FiMenu color="#52DEE5" size={26} />
				</button>
			)}

			{showSidebar && (
				<div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden" onClick={close} aria-hidden="true" />
			)}

			<aside
				className={`fixed right-0 top-0 z-50 flex min-h-screen w-full max-w-xs flex-col justify-center gap-6 border-l border-stroke bg-bgblue/95 px-10 shadow-xl backdrop-blur-xl transition-transform duration-500 ease-in-out md:hidden ${
					showSidebar ? "translate-x-0" : "translate-x-full"
				}`}
			>
				<button className="absolute right-6 top-6" onClick={close} aria-label="Close menu">
					<IoIosClose color="#52DEE5" size={40} />
				</button>

				<nav className="flex flex-col gap-5 text-lg">
					{navOptions.map((option, i) => (
						<NavOption item={option} key={i} onClick={close} />
					))}
				</nav>

				<Link
					href={data.resumeUrl}
					target="_blank"
					onClick={close}
					className="mt-2 w-fit rounded-lg border border-neon px-5 py-2.5 text-sm text-neon"
				>
					My Resume
				</Link>
			</aside>
		</>
	);
};

export default SideBar;
