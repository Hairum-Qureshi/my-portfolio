import TimelineSection from "../TimelineSection";
import timeline from "../../data/timeline.json";

export default function MyJourney() {
	return (
		<section
			id="my-journey"
			className="flex h-screen min-h-0 flex-col overflow-hidden p-5 text-slate-300"
		>
			<h2 className="mb-4 shrink-0 text-3xl font-semibold uppercase font-bayon text-shadow-[0_0_10px_#06b6d4,0_0_25px_#06b6d4]">
				My Journey
			</h2>
			<div className="relative min-h-0 flex-1">
				<div className="h-full overflow-y-auto custom-scrollbar">
					<ol className="relative ml-2 border-s border-gray-200 dark:border-gray-700">
						{timeline.map(item => (
							<li key={item.date} className="relative mb-8">
								<div className="absolute w-3 h-3 bg-gray-200 rounded-full mt-1.5 -start-1.5 border border-white dark:border-gray-900 dark:bg-gray-700" />
								<h3 className="text-lg font-semibold ml-4 mb-3 text-sky-500 font-pangolin">
									{item.date}
								</h3>
								<div className="flex flex-col gap-4 ms-4">
									{item.events.map(event => (
										<TimelineSection
											key={event.title}
											title={event.title}
											body={event.body}
										/>
									))}
								</div>
							</li>
						))}
					</ol>
				</div>
			</div>
		</section>
	);
}
