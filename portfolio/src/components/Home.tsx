import { useEffect, useState } from "react";
import Navigation from "./Navigation";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Footer from "./Footer";
import { ShootingStars } from "./ui/shooting-stars";
import moon from "../assets/moon.png";

export default function Home() {
	const [currentSection, setCurrentSection] = useState<string>("HEADER");

	useEffect(() => {
		const sectionIds = ["header", "about", "skills", "projects", "contact"];

		const updateCurrentSection = () => {
			const viewportMidpoint = window.innerHeight / 2;
			let closestSection = "HEADER";
			let closestDistance = Number.POSITIVE_INFINITY;

			sectionIds.forEach(sectionId => {
				const section = document.getElementById(sectionId);
				if (!section) return;

				const rect = section.getBoundingClientRect();
				const sectionCenter = rect.top + rect.height / 2;
				const distance = Math.abs(sectionCenter - viewportMidpoint);

				if (distance < closestDistance) {
					closestDistance = distance;
					closestSection = sectionId.toUpperCase();
				}
			});

			setCurrentSection(previousSection => {
				if (previousSection === closestSection) {
					return previousSection;
				}

				window.history.replaceState(
					null,
					"",
					`${window.location.pathname}${closestSection === "HEADER" ? "" : `#${closestSection.toLowerCase()}`}`
				);

				return closestSection;
			});
		};

		updateCurrentSection();
		window.addEventListener("scroll", updateCurrentSection, { passive: true });
		window.addEventListener("resize", updateCurrentSection);

		return () => {
			window.removeEventListener("scroll", updateCurrentSection);
			window.removeEventListener("resize", updateCurrentSection);
		};
	}, []);

	return (
		<div className="min-h-screen max-h-auto bg-gray-950">
			<div className="absolute z-10">
				<Navigation
					currentSection={currentSection}
					onSectionChange={setCurrentSection}
				/>
			</div>
			<ShootingStars
				className="flex items-center justify-center h-screen flex-col"
				id="header"
			>
				<img
					src={moon}
					className="w-60 h-60 object-contain absolute right-0 top-0 m-20
               drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]
               drop-shadow-[0_0_40px_rgba(147,197,253,0.2)] brightness-90 contrast-110
           drop-shadow-[0_0_12px_rgba(255,255,255,0.25)]"
					draggable={false}
					alt="Full Moon"
				/>
				<div className = "w-3/4 mx-30">
					<h3 className="text-white text-3xl">Hello, I'm</h3>
					<h1 className="text-white text-9xl font-bold">Hairum Qureshi</h1>

					<div className="w-full border border-sky-600 shadow-[0_0_10px_#34d399,0_0_20px_#10b981] my-3 bg-linear-to-r transition duration-1000 group-hover:duration-200" />

					<div>
						<p className="text-3xl text-slate-300 m-auto font-pangolin tracking-wide">
							A Full Stack Developer & endlessly curious builder who enjoys challenging himself
						</p>
					</div>

					{/* <div>
            <p className="text-sm text-slate-300 m-auto uppercase tracking-widest">
              I am a software engineering-focused Computer Science graduate and
              M.S. student who enjoys turning ideas into functional,
              user-focused applications. I have led software development teams
              on coursework projects while independently building full-stack
              applications through personal projects.
            </p>
          </div> */}
				</div>
			</ShootingStars>
			<div className="bg-linear-to-b from-[#07081f] to-[#020711] h-10" />
			<div>
				<div className="w-3/4 m-auto">
					<About />
				</div>
				<div className="w-3/4 m-auto">
					<Skills />
				</div>
				<div className="w-3/4 m-auto">
					<Projects />
				</div>
				<div className="w-3/4 m-auto">
					<Contact />
				</div>
				<Footer />
			</div>
		</div>
	);
}
