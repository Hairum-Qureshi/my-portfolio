import { useEffect, useState } from "react";
import Navigation from "./navigation/Navigation";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";
import Footer from "./Footer";
import { ShootingStars } from "./ui/shooting-stars";
import moon from "../assets/moon.png";
import silhouette from "../assets/Silhouette Stargazer on a Grassy Hill.png";
import MyJourney from "./sections/MyJourney";
import MyCorner from "./sections/MyCorner";

export default function Home() {
	const [currentSection, setCurrentSection] = useState<string>("HEADER");

	useEffect(() => {
		const sectionIds = [
			"header",
			"about",
			"my-journey",
			"skills",
			"my-corner",
			"projects",
			"contact"
		];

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
					closestSection = sectionId.replace(/-/g, " ").toUpperCase();
				}
			});

			setCurrentSection(previousSection => {
				if (previousSection === closestSection) {
					return previousSection;
				}

				window.history.replaceState(
					null,
					"",
					`${window.location.pathname}${closestSection === "HEADER" ? "" : `#${closestSection.toLowerCase().replace(/ /g, "-")}`}`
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
			<div className="absolute z-10 hidden lg:block">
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
					className="lg:w-60 lg:h-60 w-50 h-50 sm:w-40 sm:h-40 object-contain absolute right-0 top-0 lg:m-20 m-10 sm:block lg:block md:block hidden
               drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]
               drop-shadow-[0_0_40px_rgba(147,197,253,0.2)] brightness-90 contrast-110
           drop-shadow-[0_0_12px_rgba(255,255,255,0.25)]"
					draggable={false}
					alt="Full Moon"
				/>
				<div className="lg:w-2/3 mx-20 -mt-20 md:justify-center md:layout">
					<h3 className="text-white text-3xl font-pangolin">Hello, I'm</h3>
					<h1 className="text-white text-9xl font-bold text-shadow-[0_0_10px_#06b6d4,0_0_25px_#06b6d4] font-bayon">
						Hairum Qureshi
					</h1>
					<div>
						<p className="text-3xl text-slate-300 m-auto font-pangolin tracking-wide">
							A full-stack developer with a curiosity that rarely lets me sleep.
						</p>
					</div>
				</div>
			</ShootingStars>
			<div>
				<img
					src={silhouette}
					alt="Silhouette Stargazer on a Grassy Hill"
					className="w-full h-auto absolute bottom-0 z-5"
					draggable={false}
				/>
				<div className="w-3/4 m-auto">
					<About />
				</div>
				<div className="w-3/4 m-auto">
					<MyJourney />
				</div>
				<div className="w-3/4 m-auto">
					<Skills />
				</div>
				<div className="w-3/4 m-auto">
					<Projects />
				</div>
				<div className="w-3/4 m-auto">
					<MyCorner />
				</div>
				<div className="w-3/4 m-auto">
					<Contact />
				</div>
				<Footer />
			</div>
		</div>
	);
}
