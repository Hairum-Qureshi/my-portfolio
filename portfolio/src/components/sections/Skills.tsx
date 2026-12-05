import { FaReact } from "react-icons/fa";
import Squircle from "../Squircle";
import { SiTailwindcss } from "react-icons/si";
import { SiNestjs } from "react-icons/si";
import { BiLogoPostgresql } from "react-icons/bi";
import { SiNeon } from "react-icons/si";
import { SiDrizzle } from "react-icons/si";
import { SiRedis } from "react-icons/si";
import { skillGroups } from "../Icons";
import Pill from "../Pill";
import { GitHubCalendar } from "react-github-calendar";

export default function Skills() {
	return (
		<section
			id="skills"
			className="min-h-screen px-5 py-10 text-slate-300 sm:px-8"
		>
			<div className="flex justify-center flex-col">
				<h3 className="mb-3 text-4xl text-center w-full font-bayon tracking-widest text-shadow-[0_0_10px_#06b6d4,0_0_25px_#06b6d4]">
					My Go-To Tech Stack
				</h3>
				<p className="text-center font-pangolin italic text-slate-500">
					These are the technologies I frequently use in my personal projects!
				</p>
				<div className="grid grid-cols-3 sm:grid-cols-4 lg:flex gap-3 my-4 justify-items-center justify-center">
					<Squircle text="React" icon={<FaReact />} />
					<Squircle text="TailwindCSS" icon={<SiTailwindcss />} />
					<Squircle text="Nest.js" icon={<SiNestjs />} />
					<Squircle text="Postgres" icon={<BiLogoPostgresql />} />
					<Squircle text="NeonDB" icon={<SiNeon />} />
					<Squircle text="Drizzle" icon={<SiDrizzle />} />
					<Squircle text="Redis" icon={<SiRedis />} />
				</div>
			</div>
			<div className="mx-auto my-10 w-full max-w-5xl overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/40 p-5 sm:p-8 custom-scrollbar">
				<p className="mb-5 text-center font-mono text-sm text-slate-400">
					My current GitHub stats:
				</p>
				<div className="flex justify-center">
					<GitHubCalendar
						username="Hairum-Qureshi"
						colorScheme="dark"
						blockSize={12}
						blockMargin={4}
						fontSize={12}
					/>
				</div>
			</div>
			<h2 className="my-12 text-center text-4xl font-semibold uppercase font-bayon text-shadow-[0_0_10px_#06b6d4,0_0_25px_#06b6d4]">
				My Toolkit
			</h2>
			<div className="mx-auto grid w-full max-w-screen-2xl grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
				{skillGroups.map(group => (
					<div key={group.title}>
						<h3 className="mb-5 text-xl font-margarine uppercase text-sky-300 md:text-2xl">
							{group.title}
						</h3>
						<div className="flex flex-wrap gap-3">
							{group.skills.map(skill => (
								<Pill
									key={skill.name}
									tailwindColor={skill.tailwindColor}
									icon={skill.icon}
									skillData={skill.name}
								/>
							))}
						</div>
					</div>
				))}
			</div>
		</section>
	);
}
