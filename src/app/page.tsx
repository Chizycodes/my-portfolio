import { About } from "@/components/about";
import { Intro } from "@/components/intro/Intro";
import { ProjectsComp } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Stats } from "@/components/stats";
import { Experience } from "@/components/experience";
import { Education } from "@/components/education";
import Contact from "@/components/contact";

export default function Home() {
	return (
		<div className="w-full pb-24">
			<Intro />
			<div className="space-y-20 md:space-y-28">
				<Stats />
				<About />
				<Experience />
				<ProjectsComp />
				<Skills />
				<Education />
				<Contact />
			</div>
		</div>
	);
}
