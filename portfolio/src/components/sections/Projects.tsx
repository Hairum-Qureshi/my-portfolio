import ProjectCard from "../ProjectCard";
import projects from "../../data/projects.json";
import { useState } from "react";

export default function Projects() {
	const [showMore, setShowMore] = useState(false);
	return (
		<div
			id="projects"
			className="flex flex-col min-h-screen max-h-auto text-slate-300 p-5"
		>
				<div className="flex items-center w-full justify-center">
				<h2 className="text-4xl font-semibold uppercase my-5 font-bayon text-shadow-[0_0_10px_#06b6d4,0_0_25px_#06b6d4]">
					Projects
				</h2>
				<div className="h-1 mx-3 bg-sky-200 w-full flex items-center border border-sky-200 shadow-[0_0_10px_#06b6d4,0_0_25px_#06b6d4]" />
			</div>
			<div className="flex w-full">
				{showMore ? (
					<div className="flex w-full flex-col">
						{projects.map((project, index) => {
							return <ProjectCard key={index} project={project} />;
						})}
						<button
							onClick={() => setShowMore(false)}
							className="mt-4 self-center rounded-md border border-slate-800 bg-slate-900/60 px-4 py-2 font-mono text-sm text-slate-500 transition-all hover:cursor-pointer hover:bg-slate-800 hover:text-sky-400"
						>
							Show Less
						</button>
					</div>
				) : (
					<div className="flex flex-col w-full">
						{projects.slice(0, 3).map((project, index) => {
							return <ProjectCard key={index} project={project} />;
						})}
						<button
							onClick={() => setShowMore(true)}
							className="mt-4 self-center rounded-md border border-slate-800 bg-slate-900/60 px-4 py-2 font-mono text-sm text-slate-500 transition-all hover:cursor-pointer hover:bg-slate-800 hover:text-sky-400"
						>
							Show More
						</button>
					</div>
				)}
			</div>
		</div>
	);
}
