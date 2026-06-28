import Image from "next/image";
import React, { FC } from "react";

interface ButtonProps {
	link: string;
	icon: string;
	name: string;
}

const ContactButtons: FC<ButtonProps> = ({ link, name, icon }) => {
	return (
		<a
			className="flex items-center gap-2 rounded-lg border border-stroke px-5 py-2.5 text-neon transition-all duration-200 hover:-translate-y-0.5 hover:border-neon hover:bg-neon/10"
			href={link}
			rel="noreferrer"
			target="_blank"
		>
			<Image alt="" aria-hidden="true" height={20} src={`/images/${icon}`} width={20} />
			<span className="text-sm">{name}</span>
		</a>
	);
};

export default ContactButtons;
