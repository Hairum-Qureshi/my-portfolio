import { HashLink } from "react-router-hash-link";

export default function MobileNavigation() {
	return (
		<nav className="lg:hidden fixed top-0 left-0 w-full text-white z-50 p-5 flex justify-center font-mono bg-gradient-to-b from-slate-950 to-transparent h-30">
			<div className="flex space-x-7">
				<HashLink to="#header">HOME</HashLink>
				<HashLink to="#about">ABOUT</HashLink>
				<HashLink to="#my-journey">MY JOURNEY</HashLink>
				<HashLink to="#skills">SKILLS</HashLink>
				<HashLink to="#projects">PROJECTS</HashLink>
				<HashLink to="#contact">CONTACT</HashLink>
			</div>
		</nav>
	);
}
