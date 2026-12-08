import { useState } from "react";
import { HashLink } from "react-router-hash-link";
import { GiHamburgerMenu } from "react-icons/gi";
import { MdClose } from "react-icons/md";

export default function MobileNavigation() {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const NAV_LINKS = [
		{ name: "HOME", href: "#header" },
		{ name: "ABOUT", href: "#about" },
		{ name: "MY JOURNEY", href: "#my-journey" },
		{ name: "SKILLS", href: "#skills" },
		{ name: "PROJECTS", href: "#projects" },
		{ name: "MY CORNER", href: "#my-corner" },
		{ name: "CONTACT", href: "#contact" }
	];

	return (
		<nav className="lg:hidden fixed top-0 left-0 w-full text-white z-50 h-30 font-mono bg-gradient-to-b from-slate-950 to-transparent">
			{/* Tablet navigation */}
			<div className="hidden md:flex items-center justify-center gap-7 w-full p-5">
				{NAV_LINKS.map(link => (
					<HashLink
						key={link.href}
						to={link.href}
						smooth
						className="text-slate-300 hover:text-sky-400 transition-colors duration-200"
					>
						{link.name}
					</HashLink>
				))}
			</div>

			{/* Mobile navigation */}
			<div className="md:hidden w-full p-5 bg-slate-950/90 backdrop-blur-md">
				<div className="w-full flex justify-end">
					<button
						type="button"
						onClick={() => setIsMenuOpen(prev => !prev)}
						aria-label={isMenuOpen ? "Close menu" : "Open menu"}
						aria-expanded={isMenuOpen}
						className="p-2 rounded-lg text-slate-300 hover:text-sky-400 hover:bg-slate-800/50 transition-all duration-200"
					>
						{isMenuOpen ? <MdClose size={28} /> : <GiHamburgerMenu size={28} />}
					</button>
				</div>

				{isMenuOpen && (
					<div className="w-full px-4 py-6 mt-3 flex flex-col space-y-2 border-t border-slate-800">
						{NAV_LINKS.map(link => (
							<HashLink
								key={link.href}
								to={link.href}
								smooth
								onClick={() => setIsMenuOpen(false)}
								className="group flex items-center gap-3 px-4 py-3 rounded-md font-pangolin tracking-wider text-slate-300 hover:text-sky-400 hover:bg-sky-500/5 transition-all duration-200"
							>
								<span className="h-px w-4 bg-sky-700 group-hover:w-8 group-hover:bg-sky-400 transition-all duration-300" />
								{link.name}
							</HashLink>
						))}
					</div>
				)}
			</div>
		</nav>
	);
}
