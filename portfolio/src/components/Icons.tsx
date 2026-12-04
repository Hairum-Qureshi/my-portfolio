import type { JSX } from "react/jsx-runtime";
import { VscVscode } from "react-icons/vsc";
import {
	FaApple,
	FaMarkdown,
	FaCss3Alt,
	FaGitAlt,
	FaGithub,
	FaHtml5,
	FaJava,
	FaNodeJs,
	FaPython,
	FaReact
} from "react-icons/fa";
import { FaDatabase } from "react-icons/fa6";
import { BiLogoPostgresql } from "react-icons/bi";
import { IoLogoJavascript, IoLogoVercel } from "react-icons/io5";
import {
	SiDrizzle,
	SiExpress,
	SiMongodb,
	SiNestjs,
	SiNeon,
	SiRedis,
	SiRender,
	SiSpringboot,
	SiSupabase,
	SiTailwindcss,
	SiTypescript,
	SiFirebase,
	SiMongoose,
	SiAuth0,
	SiGooglegemini,
	SiUpstash
} from "react-icons/si";
import {
	LuBrain,
	LuCable,
	LuClipboardList,
	LuClock,
	LuDatabase,
	LuFlag,
	LuFolderTree,
	LuKanban,
	LuLightbulb,
	LuMessagesSquare,
	LuPuzzle,
	LuRefreshCw,
	LuShieldCheck,
	LuShuffle,
	LuUsers,
	LuWebhook,
	LuZap,
	LuLockKeyhole,
	LuListChecks
} from "react-icons/lu";
import { BsOpenai } from "react-icons/bs";
import { GoCopilot } from "react-icons/go";

type Skill = {
	name: string;
	icon: JSX.Element;
	tailwindColor: string;
};

export const skillGroups: { title: string; skills: Skill[] }[] = [
	{
		title: "Languages & Markup",
		skills: [
			{
				name: "JavaScript",
				icon: <IoLogoJavascript />,
				tailwindColor: "text-yellow-400"
			},
			{
				name: "TypeScript",
				icon: <SiTypescript />,
				tailwindColor: "text-blue-500"
			},
			{
				name: "Python",
				icon: <FaPython />,
				tailwindColor: "text-blue-400"
			},
			{
				name: "Java",
				icon: <FaJava />,
				tailwindColor: "text-orange-400"
			},
			{
				name: "SQL",
				icon: <FaDatabase />,
				tailwindColor: "text-sky-500"
			},
			{
				name: "HTML",
				icon: <FaHtml5 />,
				tailwindColor: "text-orange-500"
			},
			{
				name: "CSS",
				icon: <FaCss3Alt />,
				tailwindColor: "text-blue-500"
			},
			{
				name: "Markdown",
				icon: <FaMarkdown />,
				tailwindColor: "text-gray-500"
			}
		]
	},
	{
		title: "Frontend Development",
		skills: [
			{
				name: "React",
				icon: <FaReact />,
				tailwindColor: "text-cyan-400"
			},
			{
				name: "Tailwind CSS",
				icon: <SiTailwindcss />,
				tailwindColor: "text-sky-400"
			}
		]
	},
	{
		title: "Backend Development",
		skills: [
			{
				name: "NestJS",
				icon: <SiNestjs />,
				tailwindColor: "text-rose-500"
			},
			{
				name: "Express.js",
				icon: <SiExpress />,
				tailwindColor: "text-white"
			},
			{
				name: "Node.js",
				icon: <FaNodeJs />,
				tailwindColor: "text-green-500"
			},
			{
				name: "Spring Boot",
				icon: <SiSpringboot />,
				tailwindColor: "text-green-500"
			},
			{
				name: "REST APIs",
				icon: <LuWebhook />,
				tailwindColor: "text-blue-400"
			},
			{
				name: "WebSockets",
				icon: <LuCable />,
				tailwindColor: "text-violet-400"
			},
			{
				name: "Authentication",
				icon: <LuShieldCheck />,
				tailwindColor: "text-emerald-400"
			},
			{
				name: "Authorization",
				icon: <LuLockKeyhole />,
				tailwindColor: "text-emerald-400"
			},
			{
				name: "Input Validation",
				icon: <LuListChecks />,
				tailwindColor: "text-sky-400"
			}
		]
	},
	{
		title: "Databases & Data Management",
		skills: [
			{
				name: "PostgreSQL",
				icon: <BiLogoPostgresql />,
				tailwindColor: "text-blue-400"
			},
			{
				name: "MongoDB",
				icon: <SiMongodb />,
				tailwindColor: "text-green-500"
			},
			{
				name: "Redis",
				icon: <SiRedis />,
				tailwindColor: "text-red-500"
			},
			{
				name: "Drizzle ORM",
				icon: <SiDrizzle />,
				tailwindColor: "text-lime-400"
			},
			{
				name: "Mongoose",
				icon: <SiMongoose />,
				tailwindColor: "text-red-500"
			},
			{
				name: "Database Modeling",
				icon: <LuDatabase />,
				tailwindColor: "text-sky-400"
			},
			{
				name: "Caching",
				icon: <LuZap />,
				tailwindColor: "text-yellow-400"
			}
		]
	},
	{
		title: "Cloud & Managed Services",
		skills: [
			{
				name: "Firebase",
				icon: <SiFirebase />,
				tailwindColor: "text-amber-400"
			},
			{
				name: "Neon",
				icon: <SiNeon />,
				tailwindColor: "text-green-400"
			},
			{
				name: "Supabase",
				icon: <SiSupabase />,
				tailwindColor: "text-emerald-400"
			},
			{
				name: "Vercel",
				icon: <IoLogoVercel />,
				tailwindColor: "text-white"
			},
			{
				name: "Render",
				icon: <SiRender />,
				tailwindColor: "text-white"
			},
			{
				name: "Upstash",
				icon: <SiUpstash />,
				tailwindColor: "text-lime-400"
			},
			{
				name: "Auth0",
				icon: <SiAuth0 />,
				tailwindColor: "text-white"
			}
		]
	},
	{
		title: "Development Tools & Architecture",
		skills: [
			{
				name: "Git",
				icon: <FaGitAlt />,
				tailwindColor: "text-orange-500"
			},
			{
				name: "GitHub",
				icon: <FaGithub />,
				tailwindColor: "text-white"
			},
			{
				name: "VS Code",
				icon: <VscVscode />,
				tailwindColor: "text-blue-500"
			},
			{
				name: "macOS",
				icon: <FaApple />,
				tailwindColor: "text-white"
			},
			{
				name: "Monorepos",
				icon: <LuFolderTree />,
				tailwindColor: "text-indigo-400"
			}
		]
	},
	{
		title: "AI & Developer Productivity",
		skills: [
			{
				name: "Gemini API",
				icon: <SiGooglegemini />,
				tailwindColor: "text-purple-400"
			},
			{
				name: "ChatGPT",
				icon: <BsOpenai />,
				tailwindColor: "text-white"
			},
			{
				name: "GitHub Copilot",
				icon: <GoCopilot />,
				tailwindColor: "text-white"
			}
		]
	},
	{
		title: "Methodologies & Collaboration",
		skills: [
			{
				name: "Agile Methodology",
				icon: <LuRefreshCw />,
				tailwindColor: "text-sky-400"
			},
			{
				name: "Scrum Methodology",
				icon: <LuKanban />,
				tailwindColor: "text-sky-400"
			},
			{
				name: "Design Thinking",
				icon: <LuLightbulb />,
				tailwindColor: "text-sky-400"
			},
			{
				name: "Leadership",
				icon: <LuFlag />,
				tailwindColor: "text-sky-400"
			},
			{
				name: "Teamwork",
				icon: <LuUsers />,
				tailwindColor: "text-sky-400"
			},
			{
				name: "Communication",
				icon: <LuMessagesSquare />,
				tailwindColor: "text-sky-400"
			},
			{
				name: "Adaptability",
				icon: <LuShuffle />,
				tailwindColor: "text-sky-400"
			},
			{
				name: "Problem Solving",
				icon: <LuPuzzle />,
				tailwindColor: "text-sky-400"
			},
			{
				name: "Time Management",
				icon: <LuClock />,
				tailwindColor: "text-sky-400"
			},
			{
				name: "Critical Thinking",
				icon: <LuBrain />,
				tailwindColor: "text-sky-400"
			},
			{
				name: "Project Management",
				icon: <LuClipboardList />,
				tailwindColor: "text-sky-400"
			}
		]
	}
];
