import { useState } from "react";
import April2024 from "../../assets/astronomy/April 2024.png";
import March2023 from "../../assets/astronomy/March 2023.png";
import November2020 from "../../assets/astronomy/November 2020.png";
import November2025 from "../../assets/astronomy/November 2025.png";
import November2026 from "../../assets/astronomy/November 2026.png";
import October2026 from "../../assets/astronomy/October 2026.png";

const astronomyPhotos = [
	{
		src: April2024,
		date: "April 2024 Solar Eclipse",
		style: "-rotate-12 md:-translate-y-4"
	},
	{
		src: March2023,
		date: "March 2023",
		style: "rotate-6 md:-translate-y-10"
	},
	{
		src: November2020,
		date: "November 2020",
		style: "rotate-12 md:translate-y-4"
	},
	{
		src: November2025,
		date: "November 2025",
		style: "rotate-6 md:-translate-x-4"
	},
	{
		src: November2026,
		date: "November 2026",
		style: "-rotate-6 md:-translate-y-6"
	},
	{
		src: October2026,
		date: "October 2026",
		style: "rotate-3 md:translate-y-8"
	}
];

export default function MyCorner() {
	const [selectedPhotoIdx, setSelectedPhotoIdx] = useState<number | null>(null);
	const [showModal, setShowModal] = useState(false);

	return (
		<div
			id="my-corner"
			className="flex h-auto overflow-hidden from-gray-800 to-black"
		>
			<div className="flex w-full min-h-0 flex-col p-5 text-slate-300">
				<div className="flex items-center w-full justify-center">
					<h2 className="text-4xl font-semibold uppercase my-4 font-bayon text-shadow-[0_0_10px_#06b6d4,0_0_25px_#06b6d4]">
						My Corner
					</h2>
					<div className="h-1 bg-sky-200 w-full flex-1 mx-3 items-center border border-sky-200 shadow-[0_0_10px_#06b6d4,0_0_25px_#06b6d4]" />
				</div>
				<p className="mb-4 text-center font-pangolin text-xl">
					A collection of photos I've taken showcasing some of my favorite
					hobbies :&#41;
				</p>
				{showModal && selectedPhotoIdx !== null && (
					<div
						className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
						onClick={() => setShowModal(false)}
					>
						<img
							src={astronomyPhotos[selectedPhotoIdx].src}
							alt={`Astronomy photograph from ${astronomyPhotos[selectedPhotoIdx].date}`}
							className="max-w-full max-h-full"
						/>
					</div>
				)}
				<div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10 md:gap-12 max-w-3xl mx-auto px-6 py-16">
					{astronomyPhotos.map(photo => (
						<figure
							key={photo.date}
							className={`
                                relative
                                bg-stone-100 p-2 sm:p-3
                                shadow-xl shadow-black/40
                                transition-all duration-300 ease-out
                                motion-safe:hover:rotate-0
                                motion-safe:hover:scale-110
                                motion-safe:hover:translate-x-0
                                motion-safe:hover:translate-y-0
                                hover:z-20
                                ${photo.style}
                            `}
						>
							<img
								src={photo.src}
								alt={`Astronomy photograph from ${photo.date}`}
								className="w-full aspect-square object-contain bg-black"
								loading="lazy"
								draggable={false}
								onClick={() => {
									setSelectedPhotoIdx(astronomyPhotos.indexOf(photo));
									setShowModal(true);
								}}
							/>

							<figcaption className="font-pangolin text-slate-800 text-center text-sm sm:text-lg pt-3 pb-2">
								{photo.date}
							</figcaption>
						</figure>
					))}
				</div>
			</div>
		</div>
	);
}
