"use client";

import Link from "next/link";
import React, { FC } from "react";

interface INavOption {
	item: {
		name: string;
		href: string;
	};
	onClick?: () => void;
}

const NavOption: FC<INavOption> = ({ item, onClick }) => {
	return (
		<Link
			href={item.href}
			onClick={onClick}
			className="font-fira text-sm text-text transition-colors duration-200 hover:text-neon"
		>
			<span className="text-neon">#</span>
			{item.name}
		</Link>
	);
};

export default NavOption;
